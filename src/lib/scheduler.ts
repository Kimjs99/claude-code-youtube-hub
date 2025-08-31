import cron from 'node-cron';
import { VideoCollectorService } from './collector';
import { fileStorage } from './storage';

export interface ScheduledCollectionLog {
  id: string;
  timestamp: Date;
  status: 'started' | 'completed' | 'failed' | 'retrying';
  videosFound: number;
  videosAdded: number;
  videosRejected: number;
  apiCallsUsed: number;
  errors: string[];
  duration: number;
  retryAttempt?: number;
}

export interface SchedulerConfig {
  enabled: boolean;
  schedule: string; // Cron expression
  maxRetries: number;
  retryDelayMinutes: number;
  notificationEmail?: string;
}

class VideoCollectionScheduler {
  private collectorService: VideoCollectorService;
  private scheduledTask?: cron.ScheduledTask;
  private config: SchedulerConfig;
  private isRunning: boolean = false;

  constructor(config?: Partial<SchedulerConfig>) {
    this.collectorService = new VideoCollectorService();
    this.config = {
      enabled: true,
      schedule: '0 9 * * *', // Daily at 9 AM
      maxRetries: 3,
      retryDelayMinutes: 30,
      ...config,
    };
  }

  /**
   * Start the scheduled video collection
   */
  start(): void {
    if (this.scheduledTask) {
      console.log('⏰ Scheduler already running');
      return;
    }

    if (!this.config.enabled) {
      console.log('⏸️ Scheduler is disabled');
      return;
    }

    console.log(`🚀 Starting video collection scheduler with cron: ${this.config.schedule}`);
    
    this.scheduledTask = cron.schedule(this.config.schedule, async () => {
      await this.runScheduledCollection();
    }, {
      scheduled: true,
      timezone: 'America/New_York', // Adjust timezone as needed
    });

    console.log('✅ Video collection scheduler started successfully');
  }

  /**
   * Stop the scheduled video collection
   */
  stop(): void {
    if (this.scheduledTask) {
      this.scheduledTask.stop();
      this.scheduledTask.destroy();
      this.scheduledTask = undefined;
      console.log('⏹️ Video collection scheduler stopped');
    }
  }

  /**
   * Check if scheduler is running
   */
  isSchedulerRunning(): boolean {
    return !!this.scheduledTask;
  }

  /**
   * Get current scheduler status
   */
  getStatus() {
    return {
      enabled: this.config.enabled,
      running: this.isSchedulerRunning(),
      schedule: this.config.schedule,
      isCollectionInProgress: this.isRunning,
      config: this.config,
    };
  }

  /**
   * Run a manual collection (for testing)
   */
  async runManualCollection(): Promise<ScheduledCollectionLog> {
    console.log('🔄 Running manual video collection...');
    return await this.runCollection(0);
  }

  /**
   * Execute scheduled collection with retry logic
   */
  private async runScheduledCollection(): Promise<void> {
    if (this.isRunning) {
      console.log('⚠️ Collection already in progress, skipping this run');
      return;
    }

    let lastError: Error | null = null;
    
    for (let attempt = 0; attempt <= this.config.maxRetries; attempt++) {
      try {
        const log = await this.runCollection(attempt);
        
        if (log.status === 'completed') {
          console.log(`✅ Scheduled collection completed successfully (attempt ${attempt + 1})`);
          return;
        }
      } catch (error) {
        lastError = error as Error;
        console.error(`❌ Collection attempt ${attempt + 1} failed:`, error);
        
        if (attempt < this.config.maxRetries) {
          console.log(`⏳ Retrying in ${this.config.retryDelayMinutes} minutes...`);
          await this.delay(this.config.retryDelayMinutes * 60 * 1000);
        }
      }
    }

    // All retries failed
    console.error(`💥 All collection attempts failed. Last error:`, lastError);
    await this.sendFailureNotification(lastError);
  }

  /**
   * Execute a single collection run
   */
  private async runCollection(retryAttempt: number): Promise<ScheduledCollectionLog> {
    const logId = `collection_${Date.now()}_${retryAttempt}`;
    const startTime = Date.now();
    
    const log: ScheduledCollectionLog = {
      id: logId,
      timestamp: new Date(),
      status: 'started',
      videosFound: 0,
      videosAdded: 0,
      videosRejected: 0,
      apiCallsUsed: 0,
      errors: [],
      duration: 0,
      retryAttempt: retryAttempt > 0 ? retryAttempt : undefined,
    };

    this.isRunning = true;

    try {
      console.log(`📡 Starting video collection (${retryAttempt > 0 ? `retry ${retryAttempt}` : 'initial attempt'})`);
      
      // Run the collection
      const result = await this.collectorService.collectVideos({
        maxResultsPerKeyword: 15,
        minRelevanceScore: 0.5,
        enableAISummary: false, // Disable for scheduled runs to save API costs
        publishedAfter: this.getLastCollectionDate(),
        keywords: this.getScheduledKeywords(),
      });

      // Update log with results
      log.status = result.success ? 'completed' : 'failed';
      log.videosFound = result.videosFound;
      log.videosAdded = result.videosAdded;
      log.videosRejected = result.videosRejected;
      log.apiCallsUsed = result.apiCallsUsed;
      log.errors = result.errors;
      log.duration = Date.now() - startTime;

      // Save collection log
      await this.saveCollectionLog(log);

      console.log(`📊 Collection ${log.status}: ${log.videosAdded} videos added, ${log.videosRejected} rejected`);
      
      return log;

    } catch (error) {
      log.status = 'failed';
      log.errors = [error instanceof Error ? error.message : String(error)];
      log.duration = Date.now() - startTime;
      
      await this.saveCollectionLog(log);
      throw error;
    } finally {
      this.isRunning = false;
    }
  }

  /**
   * Get keywords optimized for scheduled collection
   */
  private getScheduledKeywords(): string[] {
    return [
      '"Claude Code" tutorial',
      '"Claude Code" guide',
      '"Claude Code" demo',
      '"Claude CLI" tutorial',
      'Anthropic Claude development',
    ];
  }

  /**
   * Get the last collection date to avoid duplicates
   */
  private getLastCollectionDate(): Date {
    // Get date from 2 days ago to ensure we don't miss any videos
    const date = new Date();
    date.setDate(date.getDate() - 2);
    return date;
  }

  /**
   * Save collection log to storage
   */
  private async saveCollectionLog(log: ScheduledCollectionLog): Promise<void> {
    try {
      // For now, just log to console and file
      // Later this can be saved to database
      const logData = {
        ...log,
        timestamp: log.timestamp.toISOString(),
      };
      
      console.log('📝 Collection Log:', JSON.stringify(logData, null, 2));
      
      // TODO: Save to database collection_logs table
      // await prisma.collectionLog.create({ data: logData });
      
    } catch (error) {
      console.error('Failed to save collection log:', error);
    }
  }

  /**
   * Send notification on collection failure
   */
  private async sendFailureNotification(error: Error | null): Promise<void> {
    if (!this.config.notificationEmail) {
      return;
    }

    // TODO: Implement email notification
    console.log(`📧 Would send failure notification to ${this.config.notificationEmail}:`, error?.message);
  }

  /**
   * Utility function for delays
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Update scheduler configuration
   */
  updateConfig(newConfig: Partial<SchedulerConfig>): void {
    const wasRunning = this.isSchedulerRunning();
    
    if (wasRunning) {
      this.stop();
    }

    this.config = { ...this.config, ...newConfig };

    if (wasRunning && this.config.enabled) {
      this.start();
    }

    console.log('⚙️ Scheduler configuration updated:', this.config);
  }
}

// Export singleton instance
export const videoScheduler = new VideoCollectionScheduler();

// Auto-start scheduler in production
if (process.env.NODE_ENV === 'production' || process.env.ENABLE_SCHEDULER === 'true') {
  videoScheduler.start();
  console.log('🚀 Video collection scheduler auto-started');
}