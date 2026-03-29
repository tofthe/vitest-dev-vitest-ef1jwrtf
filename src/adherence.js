// adherence.js
export class AdherenceTracker {
  constructor() {
    // Default state when the patient first opens the app
    this.boxChecked = false;
    this.status = "Adherence is unlogged for the patient";
  }

  toggleBox(isChecked) {
    this.boxChecked = isChecked;
    
    if (this.boxChecked) {
      this.status = "Adherence is logged for the patient";
    } else {
      this.status = "Adherence is unlogged for the patient";
    }
    
    return this.status;
  }
}