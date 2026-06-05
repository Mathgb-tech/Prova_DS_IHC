export function verificarPerfil(
    perfisPermitidos
) {

    const usuario = JSON.parse(

        localStorage.getItem(
            "usuario"
        )
    );

    if (!usuario) {

        window.location.href =
        "/login.html";

        return;
    }

    if (

        !perfisPermitidos.includes(
            usuario.perfil
        )

    ) {

        alert(
            "Acesso negado."
        );

        window.location.href =
        "/dashboard.html";
    }
}