import PacienteRepository from "../repositories/PacienteRepository.js";

export default class PacienteService {

    constructor() {
        this.repository = new PacienteRepository();
    }

    async listar() {
        return this.repository.listar();
    }

    async buscarPorId(id) {
        const paciente = await this.repository.buscarPorId(id);

        if (!paciente) {
            throw new Error("Paciente não encontrado.");
        }

        return paciente;
    }

    async criar(body) {
        if (!body.nome || !body.cpf) {
            throw new Error("Nome e CPF são obrigatórios.");
        }

        return this.repository.criar({
            nome: body.nome,
            cpf: body.cpf,
            telefone: body.telefone,
            email: body.email,
            data_nascimento: body.data_nascimento,
            endereco: body.endereco
        });
    }

    async atualizar(id, body) {
        await this.buscarPorId(id);

        return this.repository.atualizar(id, {
            nome: body.nome,
            cpf: body.cpf,
            telefone: body.telefone,
            email: body.email,
            data_nascimento: body.data_nascimento,
            endereco: body.endereco
        });
    }

    async deletar(id) {
        await this.buscarPorId(id);
        return this.repository.deletar(id);
    }
}
