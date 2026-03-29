// adherence.test.js
import { describe, it, expect, beforeEach } from 'vitest';
import { AdherenceTracker } from './adherence.js';

describe('TC_PA_001: Verifies Patient Adherence', () => {
  let tracker;

  // This runs before every single 'it' test to give us a fresh, clean tracker
  beforeEach(() => {
    tracker = new AdherenceTracker();
  });

  it('Checks the Adherence box off', () => {
    // Step 1: Check Box
    tracker.toggleBox(true);

    // Step 2: Verify Box appears as checked & Adherence is logged
    expect(tracker.boxChecked).toBe(true);
    expect(tracker.status).toBe('Adherence is logged for the patient');
  });

  it('Unchecks the Adherence box', () => {
    // Pre-condition: Box is already checked
    tracker.toggleBox(true);

    // Step 1: Uncheck Box
    tracker.toggleBox(false);

    // Step 2: Verify Box is Unchecked & Adherence is unlogged
    expect(tracker.boxChecked).toBe(false);
    expect(tracker.status).toBe('Adherence is unlogged for the patient');
  });
});
