import { Entity } from "classes/entities/base-entity";

export class Company extends Entity {
    constructor(obj = {}) {
        super(obj); // Call Entity constructor

        this.name = "";
        this.registration_number = ""; // Business ID (e.g., CNPJ, EIN)
        this.address = "";
        this.phone = "";
        this.email = "";
        this.website = "";
        this.industry = ""; // Industry type (e.g., Healthcare, Finance)
        this.founded = ""; // Year of foundation
        this.employees = []; // Array of Employee instances
        this.departments = []; // Array of department names

        Object.assign(this, obj);
    }

    addEmployee(employee) {
        this.employees.push(employee);
    }

    addDepartment(department) {
        this.departments.push(department);
    }

    get profile() {
        return {
            name: this.name,
            registration_number: this.registration_number,
            industry: this.industry,
            founded: this.founded,
            employees_count: this.employees.length,
            departments: this.departments,
            contact: {
                phone: this.phone,
                email: this.email,
                website: this.website,
            },
        };
    }

    introduce() {
        return `${this.name} is a ${this.industry} company, founded in ${this.founded}, with ${this.employees.length} employees across ${this.departments.length} departments.`;
    }
}