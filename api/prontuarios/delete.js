import ProntuarioController from "../../src/controllers/ProntuarioController.js";
import authMiddleware from "../../src/middleware/authMiddleware.js";

const controller = new ProntuarioController();

export default async function handler(req, res) {
    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "DELETE") {
        return res.status(405).json({ error: "Método não permitido." });
    }
    const autorizado = await authMiddleware(req, res);
    if (!autorizado) return;
    return controller.deletar(req, res);
}
