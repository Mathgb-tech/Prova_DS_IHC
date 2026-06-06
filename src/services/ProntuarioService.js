import ProntuarioRepository from "../repositories/ProntuarioRepository.js";

export default class ProntuarioService {

    constructor() {
        this.repository = new ProntuarioRepository();
    }

    async listar(usuario) {
        const filtros = {};

        if (usuario.perfil === "PACIENTE") {
            filtros.paciente_id = usuario.paciente_id;
        } else if (usuario.perfil === "PSICOLOGO") {
            filtros.psicologo_id = usuario.id;
        }

        const lista = await this.repository.listar(filtros);
        return lista.map(item => ({
            ...item,
            paciente_nome: item.pacientes?.nome ?? null
        }));
    }

    async criar(body, usuario) {
        if (!body.paciente_id || !body.anotacoes) {
            throw new Error("paciente_id e anotacoes são obrigatórios.");
        }

        return this.repository.criar({
            paciente_id: body.paciente_id,
            psicologo_id: body.psicologo_id ?? usuario.id,
            data_sessao: body.data_sessao ?? new Date().toISOString(),
            anotacoes: body.anotacoes,
            diagnostico: body.diagnostico ?? null
        });
    }

    async deletar(id) {
        if (!id) {
            throw new Error("id é obrigatório.");
        }

        await this.repository.buscarPorId(id);
        return this.repository.deletar(id);
    }
}
