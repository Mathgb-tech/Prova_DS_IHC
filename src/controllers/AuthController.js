import AuthService from "../services/AuthService.js";

export default class AuthController {

    constructor() {

        this.service =
            new AuthService();
    }

    async register(req, res) {

        try {

            const usuario =

                await this.service
                    .register(req.body);

            return res.status(201).json({
                message:
                    "Usuário criado com sucesso.",
                usuario
            });

        } catch (error) {

            return res.status(400).json({
                error:
                    error.message
            });
        }
    }

    async login(req, res) {

        try {

            const resultado =

                await this.service.login(

                    req.body.email,

                    req.body.senha
                );

            return res.status(200).json(
                resultado
            );

        } catch (error) {

            return res.status(400).json({
                error:
                    error.message
            });
        }
    }
}