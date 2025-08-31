import { NextRequest, NextResponse } from 'next/server';
import { videoScheduler } from '@/lib/scheduler';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'status':
        const status = videoScheduler.getStatus();
        return NextResponse.json({
          success: true,
          data: status,
        });

      case 'logs':
        // TODO: Implement log retrieval from database
        return NextResponse.json({
          success: true,
          data: {
            logs: [],
            message: 'Log retrieval not yet implemented',
          },
        });

      default:
        return NextResponse.json({
          success: true,
          data: {
            status: videoScheduler.getStatus(),
            availableActions: ['status', 'logs'],
          },
        });
    }

  } catch (error) {
    console.error('Scheduler API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to get scheduler information' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, config } = body;

    switch (action) {
      case 'start':
        videoScheduler.start();
        return NextResponse.json({
          success: true,
          message: 'Scheduler started',
          data: videoScheduler.getStatus(),
        });

      case 'stop':
        videoScheduler.stop();
        return NextResponse.json({
          success: true,
          message: 'Scheduler stopped',
          data: videoScheduler.getStatus(),
        });

      case 'run_manual':
        if (videoScheduler.getStatus().isCollectionInProgress) {
          return NextResponse.json({
            success: false,
            error: 'Collection already in progress',
          }, { status: 409 });
        }

        // Run collection in background
        videoScheduler.runManualCollection()
          .then(log => {
            console.log('Manual collection completed:', log);
          })
          .catch(error => {
            console.error('Manual collection failed:', error);
          });

        return NextResponse.json({
          success: true,
          message: 'Manual collection started',
          data: { 
            status: 'started',
            note: 'Collection is running in background'
          },
        });

      case 'update_config':
        if (!config) {
          return NextResponse.json({
            success: false,
            error: 'Configuration object required',
          }, { status: 400 });
        }

        videoScheduler.updateConfig(config);
        return NextResponse.json({
          success: true,
          message: 'Configuration updated',
          data: videoScheduler.getStatus(),
        });

      default:
        return NextResponse.json({
          success: false,
          error: 'Invalid action',
          availableActions: ['start', 'stop', 'run_manual', 'update_config'],
        }, { status: 400 });
    }

  } catch (error) {
    console.error('Scheduler API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process scheduler action' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { enabled, schedule, maxRetries, retryDelayMinutes, notificationEmail } = body;

    const newConfig: any = {};
    if (typeof enabled === 'boolean') newConfig.enabled = enabled;
    if (typeof schedule === 'string') newConfig.schedule = schedule;
    if (typeof maxRetries === 'number') newConfig.maxRetries = maxRetries;
    if (typeof retryDelayMinutes === 'number') newConfig.retryDelayMinutes = retryDelayMinutes;
    if (typeof notificationEmail === 'string') newConfig.notificationEmail = notificationEmail;

    if (Object.keys(newConfig).length === 0) {
      return NextResponse.json({
        success: false,
        error: 'No valid configuration parameters provided',
      }, { status: 400 });
    }

    videoScheduler.updateConfig(newConfig);

    return NextResponse.json({
      success: true,
      message: 'Scheduler configuration updated',
      data: videoScheduler.getStatus(),
    });

  } catch (error) {
    console.error('Scheduler configuration error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update scheduler configuration' },
      { status: 500 }
    );
  }
}