import { Entity } from "classes/entities/base-entity";
import { addressTypes } from "classes/enums/address-types";
import { brasilianEstates } from "classes/enums/brasilian-estates";
import { administrativeDivisions } from "classes/enums/administrative-divisions";
import { brazilRegions } from "classes/enums/brasil-regions";


export class Address extends Entity {
    constructor(data = {}) {
        super();
        this.type = "";
        this.street = "";
        this.street_number = "";
        this.street_number_complement = "";
        this.building = "";
        this.neighbourhood = "";
        this.suburb = "";
        this.city = "";
        this.city_district = "";
        this.municipality = "";
        this.county = "";
        this.state = "";
        this.state_district = "";
        this.state_code = "";
        this.region = "";
        this.postcode = "";
        this.country = "";
        this.country_code = "";
        this.display = "";
        this.iso = "";
        this.osm_id = "";
        this.osm_class = "";
        this.lat = "";
        this.lon = "";
  
        this._types = addressTypes;
        this._brazilRegions = brazilRegions;
        this._brasilianStates = brasilianEstates;
  
        this._administrativeDivisions = administrativeDivisions

      Object.assign(this, data);
    }
  
  
    getStateCodeAndRegion(stateName){
      let info = brasilianStates2.filter(el => el.name.toLowerCase() === stateName.toLowerCase())[0];
      let region = Object.entries(this._brazilRegions).map(([key,value])=>{
        if(value.states.includes(stateName)){
          return value.label['pt']
        }
      }) 
      console.log('@@@@@@@@@@@@ getStateCodeAndRegion',stateName, info, region)
      return info[0]
    }
  
  
    get isGeolocated(){
      return !!this.lat && !!this.lon
    }
  
    get searchString() {
      const street = this.street || "";
      const street_number = this.street_number || "";
      const street_number_complement = this.street_number_complement || "";
      const neighbourhood = this.neighbourhood || "";
      const city = this.city || "";
      const state = this.state || "";
      const country = this.country || "";
  
      if (!street) return;
  
      let str =  `${street} ${street_number} ${city} `
      return str.trim()
    }
  
  
    cepMask(value) {
      return value
        .replace(/\D/g, "") // Remove all non-digit characters
        .replace(/(\d{5})(\d)/, "$1-$2") // Add the dash after the first five digits
        .replace(/(-\d{3})\d+?$/, "$1"); // Limit to 8 digits (5 before and 3 after the dash)
    }
  
    isValidCEP(cep) {
      // Regular expression to match CEP formats
      const cepPattern = /^(?:\d{5}-\d{3}|\d{7}|\d{8})$/;
      // Test the CEP against the regex
      return cepPattern.test(cep);
    }
  
    
  
    
    
  
    /* 
      Explanation:
      handleKeyPress Function: This function checks if the key pressed is Enter (event.key === 'Enter'). If it is, you can execute any function or logic you need.
  
      onKeyDown Prop: The onKeyDown prop of the Input component is set to the handleKeyPress function, which ensures that it captures key presses while the input is focused.
  
      Now, when the user types in the input field and presses Enter, the specified action will be triggered.
      */
  
    async beforeSaveValidation() {
      let errors = {};
      if (!this.street) errors["street"] = true;
      if (!this.city) errors["city"] = true;
      if (!this.street_number) errors["street_number"] = true;
      if (JSON.stringify(errors) == "{}" && !this.isGeolocated()) {
        let query = `${this.street} ${this.street_number} ${this.city}`;
        await this.geolocate(query);
        console.log("beforeSaveValidation geo", this);
      }
  
      return errors;
    }
  
   
    async getAddressDataFromCEP(cep) {
      try {
        if (!this.isValidCEP(cep)) return false;
        let url = `https://viacep.com.br/ws/${cep}/json/`;
        const res = await fetch(url);
        const data = await res.json();
        console.log('geocodingPostalCode:', data);
  
        if (!data.error) {
          return this.parseViaCEP(data);
        }else{
          return {};
        }
      } catch (error) {
        console.warn("Error:", error);
        alert("CEP invalido!");
      }
    }
  
    parseViaCEP(data) {
     return{
            postcode: data.cep,
            street: data.logradouro,
            street_number_complement: data.complemento,
            neighbourhood: data.bairro,
            city: data.localidade,
            state_code: data.uf,
            state: this._brasilianStates[data.uf],
            country:'Brasil'
          }
    }
  
   
  
    nominatimAddressLookupByStreetData(addressString) {
      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        addressString
      )}&format=json&addressdetails=1`;
  
      console.log("geolocate query", encodeURIComponent(addressString));
  
      return new Promise((resolve, reject) => {
        fetch(url)
          .then((response) => response.json())
          .then((data) => {
            if (data && data.length > 0) {
              console.log("data:", data);
              resolve(data);
            } else {
              resolve([])
            }
          })
          .catch((error) => {
            console.error("Error fetching the geocoding data:", error);
            reject(error);
          });
      });
    }
  
    parseNominatimItem(item) {
      let address = item.address;
  
      let parsed = {
        
        street:address.road,
        street_number:address.house_number,
        street_number_complement: '',
        building:address.building,
        neighbourhood: address.suburb,
        city: address.city,
        city_district: address.city_district ?? '',
        municipality: address.municipality,
        county: address.county,
        state_district: address.state_district,
        state_code: Object.entries(this._brasilianStates).find(([key, value]) => value === address.state)?.[0] || '',
        state: address.state,
        region: address.region,
        postcode: address.postcode,
        country:'Brasil',
        country_code:address.country_code,
        iso: Object.entries(address).find(([key]) => key.startsWith("ISO"))?.[1] || '',
        display: item.display_name,
        osm_id:item.osm_id,
        osm_class:item.class,
        lat:item.lat,
        lon: item.lon,
      }
  
      return parsed;
    }
  
  
  //**************************************************************************** */
    geolocate(addressString) {
      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        addressString
      )}&format=json&addressdetails=1`;
  
      console.log("geolocate query", encodeURIComponent(addressString));
  
      return new Promise((resolve, reject) => {
        fetch(url)
          .then((response) => response.json())
          .then((data) => {
            if (data && data.length > 0) {
              console.log("data:", data);
              resolve(this.parseNominatimItem(data[0]));
            } else {
              alert(
                `A busca ${addressString} nao gerou nenhum resultado. Tente denovo...`
              );
              //reject(null)
            }
          })
          .catch((error) => {
            console.error("Error fetching the geocoding data:", error);
            reject(error);
          });
      });
    }
  
    static parseFromOverpassSearchTagsObject(tags) {
      let parsed = {
        street_number: tags["addr:housenumber"] || null,
        street: tags["addr:street"] || null,
        neighbourhood: tags["addr:neighbourhood"] || null,
        suburb: tags["addr:suburb"] || null,
        city: tags["addr:city"] || null,
        state: tags["addr:state"] || null,
        region: tags["addr:region"] || null,
        postcode: tags["addr:postcode"] || null,
        opening_hours: tags["opening_hours"] || null,
        country: tags["addr:country"] || null,
        country_code: tags["addr:country_code"] || null,
      };
  
      return new AddressModel(parsed).data;
    }
  
    
  
    async parseAddressSearchResult(searchResult) {
      let addressString = searchResult.display_name;
  
      let geoObject = {
        lat: searchResult.lat,
        lon: searchResult.lon,
        display: searchResult.display_name,
        place_id: searchResult.place_id,
        place_name: searchResult.name,
        place_type: searchResult.addresstype,
      };
  
      const { cep, noCepString } = this.extractAndRemoveCEP(addressString);
      const cleanedAddressString = this.cleanAddressString(
        noCepString,
        geoObject
      );
  
      await this.parsePostalCode(cep); // Output: "12345-678"
      console.log("parased cep", this.data);
      console.log(noCepString); // Output: "Rua ABC, Bairro XYZ, Cidade, Estado"
  
      const cleaned = this.cleanAddressString(cleanedAddressString, this.data);
  
      this.street_number = cleaned.split(",")[0];
      this.region = cleaned.split(",")[7];
      this.country = cleaned.split(",").slice(-1)[0];
  
      geoObject.city_district = cleaned.split(",")[1] || "";
      geoObject.municipality = cleaned.split(",")[2] || "";
      geoObject.county = cleaned.split(",")[3] || "";
      geoObject.city_district = cleaned.split(",")[4] || "";
      geoObject.state_district = cleaned.split(",")[5] || "";
      geoObject.state_name = cleaned.split(",")[6] || "";
      geoObject.region = cleaned.split(",")[7] || "";
  
      this.update({ geo: geoObject });
  
      console.log("cleanedAddressString", cleaned);
      return this;
    }
  
    cleanAddressString(addressString, geoObject) {
      // Split the addressString into an array of values
      const addressArray = addressString.split(",");
  
      // Create an array of string values from geoObject to compare against
      const geoValues = Object.values(geoObject)
        .filter((value) => typeof value === "string") // Ensure the value is a string
        .map((value) => value.trim().toLowerCase()); // Trim and convert to lowercase
  
      // Filter out values that exist in geoObject
      const cleanedArray = addressArray.filter((item) => {
        return !geoValues.includes(item.trim().toLowerCase());
      });
  
      // Join the cleaned array back into a string
      return cleanedArray.join(",").trim();
    }
  
    extractAndRemoveCEP(addressString) {
      // Regular expression to match a CEP (e.g., 12345-678 or 12345678)
      const cepRegex = /\b\d{5}-?\d{3}\b/;
  
      // Search for the CEP in the address string
      const match = addressString.match(cepRegex);
  
      if (match) {
        // Extract the CEP
        const cep = match[0];
  
        // Remove the CEP from the address string
        const noCepString = addressString
          .replace(cepRegex, "")
          .trim()
          .replace(/,\s*,/g, ",")
          .replace(/^,|,$/g, "");
  
        return { cep, noCepString };
      }
  
      // If no CEP is found, return the original address string and null for the CEP
      return {
        cep: null,
        cleanedAddressString: addressString
          .trim()
          .replace(/,\s*,/g, ",")
          .replace(/^,|,$/g, ""),
      };
    }
  
    get query() {
      const street = this.street || "";
      const street_number = this.street_number || "";
      const street_number_complement = this.street_number_complement || "";
      const neighbourhood = this.neighbourhood || "";
      const suburb = this.suburb || "";
      const city = this.city || "";
      const state = this.state || "";
      const region = this.region || "";
      const postcode = this.postcode || "";
      const country = this.country || "";
      const country_code = this.country_code || "";
  
      if (!street) return;
  
      const line1 = `${street}${street_number ? ", " : ""}${street_number}`;
  
      const line2 = `${city}${state ? ", " : ""}${state}`;
  
      return `${line1}, ${line2}`;
    }
  
    get stringify() {
      const street = this.street || "";
      const street_number = this.street_number || "";
      const street_number_complement = this.street_number_complement || "";
      const neighbourhood = this.neighbourhood || "";
      const suburb = this.suburb || "";
      const city = this.city || "";
      const state = this.state || "";
      const region = this.region || "";
      const postcode = this.postcode || "";
      const country = this.country || "";
      const country_code = this.country_code || "";
  
      if (!street) return;
  
      const line1 = `${street}${street_number ? ", " : ""}${street_number}${
        street_number_complement ? "/ " : ""
      }${street_number_complement}${neighbourhood ? "- " : ""}${neighbourhood}`;
  
      const line2 = `${city}${state ? "- " : ""}${state}${
        country ? "- " : ""
      }${country}${postcode ? "- " : ""}${postcode}`;
  
      return `${line1} ${line2}`;
    }
  
   
  
    get htmlString() {
      let header = `<strong>Endereço:</strong><br>`;
      let data = Object.keys(this.data)
        .map(
          (key) =>
            this.data[key] && `<strong>${key}:</strong> ${this.data[key]}<br>`
        )
        .join("");
      return header + data;
    }
  
    mockAddress() {
      const randomItem = (items) => items[Math.floor(Math.random() * items.length)];
    
      const streets = ["Rua das Flores", "Avenida Paulista", "Rua dos Pinheiros", "Rua 7 de Setembro", "Avenida Brasil"];
      const streetNumbers = [100, 250, 500, 800, 1200];
      const complements = ["Apt 101", "Bloco B", "Sala 204", "Cobertura", "Fundos"];
      const neighbourhoods = ["Centro", "Jardim Paulista", "Copacabana", "Bela Vista", "Ipanema"];
      const suburbs = ["Zona Sul", "Zona Norte", "Zona Leste", "Zona Oeste", "Centro"];
      const cities = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Salvador"];
      const states = ["São Paulo", "Rio de Janeiro", "Minas Gerais", "Paraná", "Bahia"];
      const stateCodes = ["SP", "RJ", "MG", "PR", "BA"];
      const regions = ["Sudeste", "Sudeste", "Sudeste", "Sul", "Nordeste"];
      const postcodes = ["01001-000", "20040-001", "30130-010", "80010-000", "40020-010"];
      const country = "Brasil";
      const countryCode = "BR";
    
      const geo = {
        lat: (Math.random() * (5 - (-34)) + (-34)).toFixed(6), // Latitude range for Brazil (-34 to 5)
        lng: (Math.random() * (34 - (-74)) + (-74)).toFixed(6), // Longitude range for Brazil (-74 to -34)
      };
    
      return {
        street: randomItem(streets),
        street_number: randomItem(streetNumbers),
        street_number_complement: randomItem(complements),
        neighbourhood: randomItem(neighbourhoods),
        suburb: randomItem(suburbs),
        city: randomItem(cities),
        state: randomItem(states),
        state_code: randomItem(stateCodes),
        region: randomItem(regions),
        postcode: randomItem(postcodes),
        country: country,
        country_code: countryCode,
        geo: geo,
      };
    }
  
    addressesFaker(){
      let types = [
        'headquarters_address',
        'billing_address',
        'shipping_address',
        'operational_address',
        'retail_address',
        'sales_office_address',
        'legal_address',
  
      ]
  
      return types.reduce((a,c)=>({...a, [c]:this.mockAddress()}),{})
      
    }
    
  }
  