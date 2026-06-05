const perfil =
    document.getElementById(
        "perfil"
    );

const camposPsicologo =
    document.getElementById(
        "camposPsicologo"
    );

perfil.addEventListener(

    "change",

    () => {

        camposPsicologo.style.display =

            perfil.value === "PSICOLOGO"

                ? "block"

                : "none";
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

        if (senha !== confirmarSenha) {

            alert(
                "Senhas diferentes."
            );

            return;
        }

        const body = {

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

            dataNascimento:
                document.getElementById(
                    "dataNascimento"
                ).value,

            senha,

            perfil:
                perfil.value,

            crp:
                document.getElementById(
                    "crp"
                )?.value,

            especialidade:
                document.getElementById(
                    "especialidade"
                )?.value
        };

        const response =

            await fetch(

                "/api/auth/register",

                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify(
                        body
                    )
                }
            );

        const data =
            await response.json();

        if (response.ok) {

            alert(
                "Cadastro realizado!"
            );

            location.href =
                "/login.html";

        } else {

            alert(
                data.error
            );
        }
    }
);