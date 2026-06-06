import PacienteService from "../services/PacienteService.js";

export default class PacienteController {

    constructor() {
        this.service = new PacienteService();
    }

    async listar(req, res) {
        try {
            const pacientes = await this.service.listar();
            return res.status(200).json(pacientes);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    async criar(req, res) {
        try {
            const paciente = await this.service.criar(req.body);
            return res.status(201).json(paciente);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }

    async atualizar(req, res) {
        try {
            const { id } = req.query;
            const paciente = await this.service.atualizar(id, req.body);
            return res.status(200).json(paciente);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.query;
            await this.service.deletar(id);
            return res.status(200).json({ message: "Paciente removido com sucesso." });
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }
}
