import jwt from "jsonwebtoken";

export default function verificarToken(
    req
) {

    const authHeader =

        req.headers.authorization;

    if (!authHeader) {

        throw new Error(
            "Token não informado."
        );
    }

    const token =

        authHeader.split(" ")[1];

    return jwt.verify(

        token,

        process.env.JWT_SECRET
    );
}