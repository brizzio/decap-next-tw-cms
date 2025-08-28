import { Person } from "classes/auxiliary/person";

export class Doctor extends Person {
    constructor(obj = {}) {
        super(obj); // Call Person constructor

        this.specialty = "";
        this.license_number = "";
        this.hospital_affiliation = "";
        this.experience_years = 0;
        this.shift_schedule = []; // Array of shifts

        Object.assign(this, obj);
    }

    addShift(shift) {
        this.shift_schedule.push(shift);
    }

    get profile() {
        return {
            fullName: this.fullName,
            specialty: this.specialty,
            license_number: this.license_number,
            hospital_affiliation: this.hospital_affiliation,
            experience: `${this.experience_years} years`,
            shifts: this.shift_schedule,
        };
    }

    introduce() {
        return `Dr. ${this.fullName}, a specialist in ${this.specialty}, with ${this.experience_years} years of experience.`;
    }
}
