import { Person } from "classes/auxiliary/person";

export class Patient extends Person {
    constructor(name, age, medicalHistory) {
      super(name, age); // Calls the parent constructor
      this.medicalHistory = medicalHistory;
    }
  
    getMedicalHistory() {
      console.log(this.medicalHistory);
    }
  }