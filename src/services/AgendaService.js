import AgendaRepository from "../repositories/AgendaRepository.js";

export default class AgendaService {

    constructor() {
        this.repository = new AgendaRepository();
    }

    async listar(usuario) {
        const filtros = {};

        if (usuario.perfil === "PACIENTE") {
            filtros.paciente_id = usuario.paciente_id;
        } else if (usuario.perfil === "PSICOLOGO") {
            filtros.psicologo_id = usuario.psicologo_id;
        }

        const lista = await this.repository.listar(filtros);
        return lista.map(item => ({
            ...item,
            paciente_nome: item.pacientes?.nome ?? null
        }));
    }

    async criar(body, usuario) {
        if (!body.paciente_id || !body.data_hora) {
            throw new Error("paciente_id e data_hora são obrigatórios.");
        }

        return this.repository.criar({
            paciente_id: body.paciente_id,
            psicologo_id: body.psicologo_id ?? usuario.id,
            data_hora: body.data_hora,
            status: body.status ?? "PENDENTE",
            observacoes: body.observacoes ?? null
        });
    }

    async atualizar(id, body) {
        if (!id) {
            throw new Error("id é obrigatório.");
        }

        await this.repository.buscarPorId(id);

        return this.repository.atualizar(id, {
            paciente_id: body.paciente_id,
            data_hora: body.data_hora,
            status: body.status,
            observacoes: body.observacoes ?? null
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
