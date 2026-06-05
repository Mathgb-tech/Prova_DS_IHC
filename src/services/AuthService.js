import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import supabase from "../config/supabase.js";

import UsuarioRepository from "../repositories/UsuarioRepository.js";

export default class AuthService {

    constructor() {

        this.repository =
            new UsuarioRepository();
    }

    async register(body) {

        const usuarioExistente =
            await this.repository.buscarPorEmail(
                body.email
            );

        if (usuarioExistente) {

            throw new Error(
                "Email já cadastrado."
            );
        }

        const senhaHash =
            await bcrypt.hash(
                body.senha,
                10
            );

        const usuario =
            await this.repository.criar({

                email: body.email,

                senha: senhaHash,

                perfil: body.perfil,

                ativo: true
            });

        try {

            if (
                body.perfil === "PACIENTE"
            ) {

                const { error } =
                    await supabase

                        .from("pacientes")

                        .insert({

                            usuario_id:
                                usuario.id,

                            nome:
                                body.nome,

                            cpf:
                                body.cpf,

                            telefone:
                                body.telefone,

                            email:
                                body.email,

                            data_nascimento:
                                body.dataNascimento,

                            endereco:
                                body.endereco
                        });

                if (error) {

                    throw error;
                }
            }

            else if (
                body.perfil === "PSICOLOGO"
            ) {

                const { error } =
                    await supabase

                        .from("psicologos")

                        .insert({

                            usuario_id:
                                usuario.id,

                            nome:
                                body.nome,

                            cpf:
                                body.cpf,

                            telefone:
                                body.telefone,

                            crp:
                                body.crp,

                            especialidade:
                                body.especialidade
                        });

                if (error) {

                    throw error;
                }
            }

            return usuario;

        } catch (error) {

            await supabase

                .from("usuarios")

                .delete()

                .eq(
                    "id",
                    usuario.id
                );

            throw new Error(
                error.message
            );
        }
    }

    async login(email, senha) {

        const usuario =

            await this.repository
                .buscarPorEmail(email);

        if (!usuario) {

            throw new Error(
                "Usuário não encontrado."
            );
        }

        const senhaValida =

            await bcrypt.compare(
                senha,
                usuario.senha
            );

        if (!senhaValida) {

            throw new Error(
                "Senha inválida."
            );
        }

        const token = jwt.sign(

            {
                id: usuario.id,
                perfil: usuario.perfil
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "24h"
            }
        );

        return {
            token,
            usuario: {
                id: usuario.id,
                email: usuario.email,
                perfil: usuario.perfil
            }
        };
    }
}