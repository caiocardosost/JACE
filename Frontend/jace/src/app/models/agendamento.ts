import { Paciente } from "./paciente";
import { Procedimento } from "./procedimento";
import { Profissional } from "./profissional";

export class Agendamento {
    id!: number;
    paciente!: Paciente;
    profissional!: Profissional;
    procedimento!: Procedimento[];
    data!: string;
    horarioInicio!: string;
    horarioFim!: string;
    status!: string;
    observacoes!: string;
    motivoCancelamento!: string;
}
