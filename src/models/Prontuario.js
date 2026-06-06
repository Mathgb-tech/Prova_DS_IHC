export default class Prontuario {
    constructor({
        id,
        paciente_id,
        psicologo_id,
        data_sessao,
        anotacoes,
        diagnostico
    }) {
        this.id = id;
        this.paciente_id = paciente_id;
        this.psicologo_id = psicologo_id;
        this.data_sessao = data_sessao;
        this.anotacoes = anotacoes;
        this.diagnostico = diagnostico;
    }
}
