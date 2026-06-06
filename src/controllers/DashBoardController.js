import DashBoardService from "../services/DashBoardService.js";

export default class DashBoardController {

    constructor() {
        this.service = new DashBoardService();
    }

    async stats(req, res) {
        try {
            const dados = await this.service.obterStats();
            return res.status(200).json(dados);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
}
