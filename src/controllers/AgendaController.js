import AgendaService from "../services/AgendaService.js";

export default class AgendaController {

    constructor() {
        this.service = new AgendaService();
    }

    async listar(req, res) {
        try {
            const agendamentos = await this.service.listar(req.usuario);
            return res.status(200).json(agendamentos);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    async criar(req, res) {
        try {
            const agendamento = await this.service.criar(req.body, req.usuario);
            return res.status(201).json(agendamento);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }

    async atualizar(req, res) {
        try {
            const { id } = req.query;
            const agendamento = await this.service.atualizar(id, req.body);
            return res.status(200).json(agendamento);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.query;
            await this.service.deletar(id);
            return res.status(200).json({ message: "Agendamento removido com sucesso." });
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }
}
