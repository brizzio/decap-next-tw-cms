import { Entity } from "./base-entity";

export class SUSProcedureGuide extends Entity{
    constructor({ code, name, description, specialty, duration, estimatedCost, requirements }) {
      this.code = code; // Código SUS do procedimento
      this.name = name; // Nome do procedimento
      this.description = description; // Descrição breve
      this.specialty = specialty; // Especialidade médica necessária
      this.duration = duration || "Indefinido"; // Tempo médio do procedimento
      this.estimatedCost = estimatedCost || "Não disponível"; // Valor estimado no SUS
      this.requirements = requirements || []; // Requisitos para realizar o procedimento
    }
  
    getFormattedDetails() {
      return `
        🏥 **Procedimento SUS**
        📌 Código: ${this.code}
        ${'&#127856;'} Nome: ${this.name}
        📖 Descrição: ${this.description}
        👨‍⚕️ Especialidade: ${this.specialty}
        ⏳ Tempo Médio: ${this.duration}
        💰 Custo Estimado: ${this.estimatedCost}
        ✅ Requisitos: ${this.requirements.length > 0 ? this.requirements.join(", ") : "Nenhum"}
      `;
    }
  
    static fromJSON(json) {
      return new SUSProcedureGuide(JSON.parse(json));
    }
  }
  
  // Exemplo de Uso:
  const consultaCardiologica = new SUSProcedureGuide({
    code: "10101001",
    name: "Consulta com Cardiologista",
    description: "Avaliação médica para pacientes com problemas cardíacos.",
    specialty: "Cardiologia",
    duration: "30 minutos",
    estimatedCost: "Gratuito pelo SUS",
    requirements: ["Encaminhamento médico", "Cartão do SUS"],
  });
  
  console.log(consultaCardiologica.getFormattedDetails());