import { Person } from "classes/auxiliary/person";

export class User extends Person {
    constructor(obj = {}) {
        super(obj); // Call Person constructor

        this.username = "";
        this.email = "";
        this.password = "";
        this.role = "user"; // Default role

        Object.assign(this, obj);
    }

    changePassword(newPassword) {
        this.password = newPassword;
        return "Password updated successfully.";
    }

    promote(newRole) {
        this.role = newRole;
        return `${this.fullName} is now a ${this.role}.`;
    }

    get profile() {
        return {
            fullName: this.fullName,
            username: this.username,
            email: this.email,
            role: this.role,
        };
    }
}