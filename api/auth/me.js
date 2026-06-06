import authMiddleware from "../../src/middleware/authMiddleware.js";

export default async function handler(req, res) {
    // Handle CORS preflight
    if (req.method === "OPTIONS") {
        return res.status(200).end();
    }

    if (req.method !== "GET") {
        return res.status(405).json({ error: "Método não permitido." });
    }

    const autorizado = await authMiddleware(req, res);
    if (!autorizado) return;

    return res.status(200).json({
        id: req.usuario.id,
        perfil: req.usuario.perfil
    });
}
