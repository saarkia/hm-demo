'use client';

import { useEffect } from 'react';
import { initializeBrazeWithUser } from '@/lib/braze';

// Hardcoded user ID for demo
const DEMO_USER_ID = 'hm1';

export default function BrazeInitializer() {
  useEffect(() => {
    // Initialize Braze with user ID in the correct order:
    // 1. Initialize -> 2. Enable IAM -> 3. Set user -> 4. Open session
    // 
    // Using forceRefresh=true to wipe cached data and ensure fresh trigger sync
    // This is important for demos where IAM campaigns may have been updated
    initializeBrazeWithUser(DEMO_USER_ID, true).then((success) => {
      if (success) {
        console.log('[BrazeInitializer] Braze fully ready for user:', DEMO_USER_ID);
        console.log('[BrazeInitializer] IAM triggers should now be synced from backend');
      }
    });
  }, []);

  return null;
}
