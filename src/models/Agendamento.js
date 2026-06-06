export default class Agendamento {
    constructor({
        id,
        paciente_id,
        psicologo_id,
        data_hora,
        status,
        observacoes
    }) {
        this.id = id;
        this.paciente_id = paciente_id;
        this.psicologo_id = psicologo_id;
        this.data_hora = data_hora;
        this.status = status;
        this.observacoes = observacoes;
    }
}
