const perfil =
    document.getElementById(
        "perfil"
    );

const camposPaciente =
    document.getElementById(
        "camposPaciente"
    );

const camposPsicologo =
    document.getElementById(
        "camposPsicologo"
    );

perfil.addEventListener(

    "change",

    () => {

        if (
            perfil.value === "PSICOLOGO"
        ) {

            camposPaciente.style.display =
                "none";

            camposPsicologo.style.display =
                "block";
        }

        else {

            camposPaciente.style.display =
                "block";

            camposPsicologo.style.display =
                "none";
        }
    }
);

const form =
    document.getElementById(
        "formCadastro"
    );

form.addEventListener(

    "submit",

    async (event) => {

        event.preventDefault();

        const senha =
            document.getElementById(
                "senha"
            ).value;

        const confirmarSenha =
            document.getElementById(
                "confirmarSenha"
            ).value;

        if (
            senha !== confirmarSenha
        ) {

            alert(
                "As senhas não coincidem."
            );

            return;
        }

        let body;

        if (
            perfil.value === "PACIENTE"
        ) {

            body = {

                nome:
                    document.getElementById(
                        "nome"
                    ).value,

                email:
                    document.getElementById(
                        "email"
                    ).value,

                telefone:
                    document.getElementById(
                        "telefone"
                    ).value,

                cpf:
                    document.getElementById(
                        "cpfPaciente"
                    ).value,

                dataNascimento:
                    document.getElementById(
                        "dataNascimento"
                    ).value,

                endereco:
                    document.getElementById(
                        "endereco"
                    ).value,

                senha,

                perfil:
                    "PACIENTE"
            };
        }

        else {

            body = {

                nome:
                    document.getElementById(
                        "nome"
                    ).value,

                email:
                    document.getElementById(
                        "email"
                    ).value,

                telefone:
                    document.getElementById(
                        "telefone"
                    ).value,

                cpf:
                    document.getElementById(
                        "cpfPsicologo"
                    ).value,

                crp:
                    document.getElementById(
                        "crp"
                    ).value,

                especialidade:
                    document.getElementById(
                        "especialidade"
                    ).value,

                senha,

                perfil:
                    "PSICOLOGO"
            };
        }

        const response =
            await fetch(

                "/api/auth/register",

                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            body
                        )
                }
            );

        const data =
            await response.json();

        if (
            response.ok
        ) {

            alert(
                "Cadastro realizado com sucesso."
            );

            location.href =
                "/login.html";
        }

        else {

            alert(
                data.error
            );
        }
    }
);