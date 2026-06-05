import AuthController from "../../src/controllers/AuthController.js";

const controller =
    new AuthController();

export default async function handler(
    req,
    res
) {

    if (req.method !== "POST") {

        return res.status(405).json({
            error:
                "Método não permitido."
        });
    }

    return controller.register(
        req,
        res
    );
}