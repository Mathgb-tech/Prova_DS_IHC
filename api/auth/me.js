import authMiddleware
from "../../src/middleware/authMiddleware.js";

export default async function handler(
    req,
    res
) {

    const autorizado =

    authMiddleware(
        req,
        res
    );

    if (!autorizado) {

        return;
    }

    return res.status(200).json({

        id:
        req.usuario.id,

        perfil:
        req.usuario.perfil
    });
}