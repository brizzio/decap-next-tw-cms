export class Entity{
    constructor(){
        
        this._language = '';
        this._setter = null
        this._user = null
        
        this.created_at= null;
        this.created_by= null;
        this.updated_at= null;
        this.updated_by= null;

        this._collection=null;

        this._errors = {};
            
      }
      
      get errors() {
        return Object.keys(this._errors).length
        ?JSON.parse(JSON.stringify(this._errors))
        :null
      }
    
      set errors(err) {
        this._errors = err;
        if(this._setter) this.updateState()
      }

      setError(key) {
        if(this.hasError){
            this._errors[key] = true
        }else{
            this.errors = {[key]:true}
        }
        if(this._setter) this.updateState()
        return this.errors
      }

      clearErrors() {
        for (const key in this._errors) {
          this._errors[key] = false;
          if(this._setter) this.updateState()
        }
      }
    
      get hasError() {
        for (const key in this.errors) {
          if (this.errors[key] === true) {
            return true; // Return true if any property is true
          }
        }
        return false; // Return false if no properties are true
      }
      
      set user(email) {
        this._user = email;
        if(this._setter) this.updateState()
      }
    
      get user() {
        return this._user; // Return the internal property
      }
  
      get setter(){
          return this._setter
      }
  
    
      set setter(stateSetter){
          this._setter = stateSetter
          this.updateState()
      }
   
      set language(lang) {
        this._language = lang;
        if(this._setter) this.updateState()
      }
    
      get language() {
        return this._language?this._language:'pt-BR'; // Return the internal property
      }
  
  
      get collection() {
        return this._collection; // Use static property
      }
  
      
      get data(){
          let obj = Object.assign({},this)
          for (const key in obj) {
            if (key.startsWith('_')) {
              delete obj[key];
            }
          }
          return obj;
      }
  
    
      get formData() {
        let obj = Object.assign({}, this);
        for (const key in obj) {
          if (key.startsWith('_')) {
            delete obj[key];
          } else {
            if (Array.isArray(obj[key])) {
              obj[key] = []; // Set to an empty array if it's an array
            } else if (typeof obj[key] === 'object' && obj[key] !== null) {
              obj[key] = {}; // Set to an empty object if it's an object
            } else {
              obj[key] = ''; // Set to an empty string for other types
            }
          }
        }
        //add existing values to object
        let valued = Object.fromEntries(
          Object.entries(this.data).filter(([_, value]) => value !== null)
        )
        return JSON.parse(JSON.stringify(Object.assign(obj, valued)));
      }
  
      clear() {
        let obj = Object.assign({}, this);
        for (const key in obj) {
          if (key.startsWith('_')) {
            delete obj[key];
          } else {
            if (Array.isArray(obj[key])) {
              obj[key] = []; // Set to an empty array if it's an array
            } else if (typeof obj[key] === 'object' && obj[key] !== null) {
              obj[key] = {}; // Set to an empty object if it's an object
            } else {
              obj[key] = ''; // Set to an empty string for other types
            }
          }
        }
       
        return JSON.parse(JSON.stringify(obj));
      }
  
      renameProperty(obj, oldProp, newProp) {
        if (oldProp in obj) {
          obj[newProp] = obj[oldProp]; // Add the new property
          delete obj[oldProp]; // Delete the old property
        }
      }
  
      update(data = null){
        if(!data) return;
        let cleaned = Object.fromEntries(
          Object.entries(data).filter(([_, value]) => value !== null)
        )
        Object.assign(this, cleaned)
        if(this.setter) this.updateState()
        
      }
  
      updateState(){
        if (this.setter){
          this.setter((prev) => {
            let updated = Object.assign({}, prev, this);
            const newInstance = new this.constructor(updated);
            //console.log('update State', newInstance)
            return newInstance;
          });
          
        }
      }
  
      
      clone() {
        let data = Object.assign({}, this);
        return new this.constructor(data);
      }
  
            
      //map operators
      
     properties() {
        return Object.entries(this.data)
     }
  
    // Get all items
    getAllMapItems() {
        return Array.from(this.data.entries()).map(([key, value]) => ({
            key,
            ...value,
        }));
    }

    getFormattedDetails(title=null) {
        let str = title
        ?`
           ☰ ** ${title} **
        `
        :""

        let props = Object.entries(this.data).map(([key, value]) =>`⚊ ${key}:${value}`);

        return `
        ${str}
        ${props.join("/n")}
        `
      }
  
        // Get all items for a specific language
        getAllMapItemsByLanguage(mapInstance, language) {
            return Array.from(mapInstance.entries()).map(([key, value]) => ({
                key,
                label: value.label[language] || null,
                description: value.description[language] || null,
            }));
        }
  
        localDate() {
          const dataAtual = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().substr(0, 10);
          return dataAtual;
        }
  
        generateID() {
          // Function to generate a random alphanumeric character
          function getRandomAlpha() {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
            const randomIndex = window.crypto.getRandomValues(new Uint32Array(1))[0] % chars.length;
            return chars[randomIndex];
          }
        
          // Function to generate a random digit
          function getRandomDigit() {
            const randomDigit = window.crypto.getRandomValues(new Uint32Array(1))[0] % 10;
            return randomDigit.toString();
          }
        
          // Generate 4 random digits
          let digits = '';
          for (let i = 0; i < 4; i++) {
            digits += getRandomDigit();
          }
        
          // Generate 4 random alphabetic characters
          let alphas = '';
          for (let i = 0; i < 4; i++) {
            alphas += getRandomAlpha();
          }
        
          // Combine digits and alphas and shuffle the result
          let result = (digits + alphas).split('').sort(() => 0.5 - Math.random()).join('');
        
          return result;
        }
     
        
    
}

/* 
 getFormattedDetails() {
      return `
        ☰ **Procedimento SUS** ⚡⚪⚬ ⚯ ⛆ ⛌ ⛒ ⛛ ✉
        ⚆ Código: ${this.code}
        ☒ Nome: ${this.name}
        ♢ Descrição: ${this.description}
        ☺ Especialidade: ${this.specialty}
        ⚊ Tempo Médio: ${this.duration}
        ⚐ Custo Estimado: ${this.estimatedCost}
        ⚙ Requisitos: ${this.requirements.length > 0 ? this.requirements.join(", ") : "Nenhum"}
      `;
    }
  

*/