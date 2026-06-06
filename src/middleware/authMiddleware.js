import jwt from "jsonwebtoken";
import supabase from "../config/supabase.js";

export default async function authMiddleware(req, res) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.status(401).json({ error: "Token não informado." });
        return false;
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.perfil === "PACIENTE") {
            const { data } = await supabase
                .from("pacientes")
                .select("id")
                .eq("usuario_id", decoded.id)
                .maybeSingle();
            decoded.paciente_id = data?.id;
        } else if (decoded.perfil === "PSICOLOGO") {
            const { data } = await supabase
                .from("psicologos")
                .select("id")
                .eq("usuario_id", decoded.id)
                .maybeSingle();
            decoded.psicologo_id = data?.id;
        }

        req.usuario = decoded;
        return true;
    } catch {
        res.status(401).json({ error: "Token inválido." });
        return false;
    }
}
