import jwt from "jsonwebtoken";

export default function authMiddleware(
    req,
    res
) {

    const authHeader =
    req.headers.authorization;

    if (!authHeader) {

        return res.status(401).json({

            error:
            "Token não informado."
        });
    }

    const token =
    authHeader.split(" ")[1];

    try {

        const decoded = jwt.verify(

            token,

            process.env.JWT_SECRET
        );

        req.usuario =
        decoded;

        return true;

    } catch {

        res.status(401).json({

            error:
            "Token inválido."
        });

        return false;
    }
}