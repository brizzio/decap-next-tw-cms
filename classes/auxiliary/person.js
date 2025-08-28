export class Person extends Entity {
    constructor(obj = {}) {
        super(); // Call Entity constructor

        this.first_name = "";
        this.last_name = "";
        this.age = 0;
        this.gender = "";
        this.nationality = "";

        Object.assign(this, obj);
    }

    get fullName() {
        return `${this.first_name} ${this.last_name}`.trim();
    }

    introduce() {
        return `Hi, I'm ${this.fullName}, a ${this.age}-year-old ${this.gender} from ${this.nationality}.`;
    }

    celebrateBirthday() {
        this.age++;
        return `Happy Birthday, ${this.fullName}! You are now ${this.age} years old.`;
    }
}