const token =
localStorage.getItem("token");

const usuario =
JSON.parse(
    localStorage.getItem("usuario")
);

if (!token || !usuario) {

    localStorage.clear();

    window.location.href =
    "/login.html";
}