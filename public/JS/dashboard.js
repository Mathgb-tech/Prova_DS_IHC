const usuario = JSON.parse(

    localStorage.getItem(
        "usuario"
    )
);

document.getElementById(
    "usuarioInfo"
).innerText =

`${usuario.email}
(${usuario.perfil})`;

document.getElementById(
    "logoutBtn"
).addEventListener(

    "click",

    () => {

        localStorage.clear();

        window.location.href =
        "/login.html";
    }
);