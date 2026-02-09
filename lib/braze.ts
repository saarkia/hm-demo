'use client';

import * as braze from '@braze/web-sdk';

// Event queue for events fired before SDK is ready
interface QueuedEvent {
  eventName: string;
  properties?: Record<string, unknown>;
}

const eventQueue: QueuedEvent[] = [];
let initialized = false;
let fullyReady = false;
let initializationPromise: Promise<boolean> | null = null;

/**
 * Initialize the Braze SDK with a user ID
 * Following the correct order from learnings.md:
 * 1. Initialize
 * 2. Enable IAM display
 * 3. Change user (AWAIT this!)
 * 4. Open session (triggers sync)
 * 5. Process queued events
 * 
 * @param userId - The user ID to identify
 * @param forceRefresh - If true, wipes cached data to force fresh trigger sync
 */
export async function initializeBrazeWithUser(userId: string, forceRefresh: boolean = false): Promise<boolean> {
  // Return existing promise if initialization is in progress
  if (initializationPromise && !forceRefresh) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    if (fullyReady && !forceRefresh) {
      return true;
    }

    const apiKey = process.env.NEXT_PUBLIC_BRAZE_API_KEY;
    const sdkEndpoint = process.env.NEXT_PUBLIC_BRAZE_SDK_ENDPOINT;

    if (!apiKey || !sdkEndpoint) {
      console.warn(
        '[Braze] Missing environment variables. Set NEXT_PUBLIC_BRAZE_API_KEY and NEXT_PUBLIC_BRAZE_SDK_ENDPOINT to enable Braze.'
      );
      return false;
    }

    try {
      // 1. Initialize SDK
      braze.initialize(apiKey, {
        baseUrl: sdkEndpoint,
        enableLogging: process.env.NODE_ENV === 'development',
        allowUserSuppliedJavascript: true,
        serviceWorkerLocation: '/service-worker.js',
        manageServiceWorkerExternally: false,
      });

      initialized = true;
      console.log('[Braze] SDK initialized');

      // Force refresh: wipe cached data to get fresh triggers
      if (forceRefresh) {
        console.log('[Braze] Wiping cached data for fresh trigger sync...');
        braze.wipeData();
        // Small delay after wipe
        await new Promise(resolve => setTimeout(resolve, 200));
        
        // Re-initialize after wipe
        braze.initialize(apiKey, {
          baseUrl: sdkEndpoint,
          enableLogging: process.env.NODE_ENV === 'development',
          allowUserSuppliedJavascript: true,
          serviceWorkerLocation: '/service-worker.js',
          manageServiceWorkerExternally: false,
        });
      }

      // 2. Enable automatic in-app message display
      braze.automaticallyShowInAppMessages();
      console.log('[Braze] IAM display enabled');

      // 3. Change user BEFORE openSession - MUST await this!
      // This ensures trigger sync happens for the correct user
      console.log(`[Braze] Setting user to: ${userId}...`);
      await braze.changeUser(userId);
      console.log(`[Braze] User set to: ${userId}`);

      // 4. Open session - this triggers the sync with backend
      braze.openSession();
      console.log('[Braze] Session opened, triggers syncing...');

      // Wait for trigger sync to complete
      await new Promise(resolve => setTimeout(resolve, 1000));

      fullyReady = true;
      console.log('[Braze] SDK fully ready - triggers should be synced');

      // 5. Process any queued events
      processEventQueue();

      return true;
    } catch (error) {
      console.error('[Braze] Failed to initialize:', error);
      return false;
    }
  })();

  return initializationPromise;
}

/**
 * Process queued events after SDK initialization
 */
function processEventQueue(): void {
  console.log(`[Braze] Processing ${eventQueue.length} queued events`);
  while (eventQueue.length > 0) {
    const event = eventQueue.shift();
    if (event) {
      braze.logCustomEvent(event.eventName, event.properties);
      console.log(`[Braze] Queued event logged: ${event.eventName}`);
    }
  }
}

/**
 * Log a custom event to Braze
 * Events are queued if SDK is not yet fully ready
 */
export function logCustomEvent(
  eventName: string,
  eventProperties?: Record<string, unknown>
): void {
  if (fullyReady && braze.isInitialized()) {
    try {
      braze.logCustomEvent(eventName, eventProperties);
      console.log(`[Braze] Event logged: ${eventName}`, eventProperties || '');
    } catch (error) {
      console.error(`[Braze] Failed to log event "${eventName}":`, error);
    }
  } else {
    // Queue event for later
    eventQueue.push({ eventName, properties: eventProperties });
    console.log(`[Braze] Event queued: ${eventName} (SDK not fully ready)`);
  }
}

/**
 * Request Content Cards refresh
 */
export function requestContentCardsRefresh(): void {
  if (fullyReady && braze.isInitialized()) {
    braze.requestContentCardsRefresh();
    console.log('[Braze] Content Cards refresh requested');
  }
}

/**
 * Subscribe to Content Cards updates
 */
export function subscribeToContentCards(
  callback: (cards: braze.Card[]) => void
): braze.Unsubscribe | null {
  if (initialized && braze.isInitialized()) {
    return braze.subscribeToContentCardsUpdates(callback);
  }
  return null;
}

/**
 * Get the Braze SDK instance for advanced usage
 */
export function getBrazeInstance() {
  return braze;
}

/**
 * Check if SDK is fully ready (initialized + user set + session open)
 */
export function isReady(): boolean {
  return fullyReady && braze.isInitialized();
}

/**
 * Toggle SDK logging (for debugging)
 */
export function toggleLogging(): void {
  if (braze.isInitialized()) {
    braze.toggleLogging();
  }
}
