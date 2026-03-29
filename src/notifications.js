// notifications.js
export class NotificationSystem {
  constructor() {
    // A Set to keep track of patients who have consented to notifications
    this.enrolledPatients = new Set();
  }

  activateNotifications(patientId) {
    this.enrolledPatients.add(patientId);
    return "Patient is enrolled into the Adherence notification Database";
  }

  deactivateNotifications(patientId) {
    this.enrolledPatients.delete(patientId);
    return "Patient is unenrolled from the Adherence notification Database";
  }

  sendNotification(patientId, simulateNetworkFailure = false) {
    if (!this.enrolledPatients.has(patientId)) {
      return "Cannot send: Patient not enrolled";
    }

    if (simulateNetworkFailure) {
      // Per your test case: if it fails, they need to enroll again
      this.enrolledPatients.delete(patientId);
      return "Notification is Sent but NOT Received by Patient";
    }

    return "Notification is Received";
  }
}