import ProntuarioService from "../services/ProntuarioService.js";

export default class ProntuarioController {

    constructor() {
        this.service = new ProntuarioService();
    }

    async listar(req, res) {
        try {
            const prontuarios = await this.service.listar(req.usuario);
            return res.status(200).json(prontuarios);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    async criar(req, res) {
        try {
            const prontuario = await this.service.criar(req.body, req.usuario);
            return res.status(201).json(prontuario);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.query;
            await this.service.deletar(id);
            return res.status(200).json({ message: "Prontuário removido com sucesso." });
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }
}
