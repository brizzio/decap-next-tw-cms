import { Company } from "classes/auxiliary/company";

export class Hospital extends Company {
    constructor(obj = {}) {
        super(obj); // Call Company constructor

        this.type = "Hospital"; // Default type
        this.medical_departments = []; // List of departments
        this.beds_available = 0;
        this.doctors = []; // Array of Doctor instances
        this.emergency_services = false;
        this.operating_hours = "";

        Object.assign(this, obj);
    }

    addDepartment(department) {
        this.medical_departments.push(department);
    }

    addDoctor(doctor) {
        this.doctors.push(doctor);
    }

    get profile() {
        return {
            name: this.name,
            type: this.type,
            departments: this.medical_departments,
            beds_available: this.beds_available,
            doctors_count: this.doctors.length,
            emergency_services: this.emergency_services ? "Available" : "Not Available",
            operating_hours: this.operating_hours,
        };
    }

    introduce() {
        return `${this.name} is a healthcare facility with ${this.doctors.length} doctors, offering medical services in ${this.medical_departments.length} departments.`;
    }
}
