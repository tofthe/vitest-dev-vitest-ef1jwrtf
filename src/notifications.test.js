// notifications.test.js
import { describe, it, expect, beforeEach } from 'vitest';
import { NotificationSystem } from './notifications.js';

describe('TC_AA_001: Sends Adherence Alert', () => {
  let system;
  const patientId = 'patient_123';

  beforeEach(() => {
    system = new NotificationSystem();
  });

  it('Sends Notification to Patient successfully', () => {
    // Step 1: Activate Notifications
    const enrollMsg = system.activateNotifications(patientId);
    expect(enrollMsg).toBe(
      'Patient is enrolled into the Adherence notification Database'
    );

    // Step 2: Receive Notifications
    const sendMsg = system.sendNotification(patientId, false);
    expect(sendMsg).toBe('Notification is Received');
  });

  it('Unenrolls from Notifications', () => {
    // Pre-condition: Need to be registered/enrolled first
    system.activateNotifications(patientId);

    // Step 1: De-activate Notifications
    const unenrollMsg = system.deactivateNotifications(patientId);
    expect(unenrollMsg).toBe(
      'Patient is unenrolled from the Adherence notification Database'
    );

    // Step 2: Make sure Notifications are not received
    const sendMsg = system.sendNotification(patientId, false);
    expect(sendMsg).toBe('Cannot send: Patient not enrolled');
  });

  it('Sends Notification to Patient but Patient does not Receive it', () => {
    // Step 1: Activate Notifications
    system.activateNotifications(patientId);

    // Step 2 & 3: Send Notifications, but patient does not receive it
    const sendMsg = system.sendNotification(patientId, true);
    expect(sendMsg).toBe('Notification is Sent but NOT Received by Patient');

    // Verify Post-condition: Patient was dropped and needs to enroll again
    expect(system.enrolledPatients.has(patientId)).toBe(false);
  });
});
