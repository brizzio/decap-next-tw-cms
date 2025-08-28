import { Entity } from "./base-entity";

export class Procedure extends Entity{
    constructor(obj={}) {
    super()
      this.doctor = doctor; // Instance of a Doctor
      this.patient = patient; // Instance of a Patient
      this.hospital = hospital; // Instance of a Hospital
      this.startTime = new Date(startTime); // Start time of the procedure
      this.endTime = new Date(endTime); // End time of the procedure
      this.cost = cost; // Cost of the procedure

      Object.assign(this, obj)
    }
  
    // Method to get the duration of the procedure
    getDuration() {
      const durationInMilliseconds = this.endTime - this.startTime;
      const durationInHours = durationInMilliseconds / (1000 * 60 * 60); // Convert to hours
      return durationInHours;
    }
  
    // Method to display procedure details
    displayDetails() {
      console.log(`Procedure Details:`);
      console.log(`Doctor: ${this.doctor.name}`);
      console.log(`Patient: ${this.patient.name}`);
      console.log(`Hospital: ${this.hospital.name}`);
      console.log(`Start Time: ${this.startTime.toISOString()}`);
      console.log(`End Time: ${this.endTime.toISOString()}`);
      console.log(`Duration: ${this.getDuration()} hours`);
      console.log(`Cost: $${this.cost}`);
    }
  }
  