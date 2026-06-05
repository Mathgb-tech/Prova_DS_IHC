export default class Usuario {

    constructor({

        id,
        nome,
        email,
        senha,
        perfil

    }) {

        this.id = id;
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.perfil = perfil;
    }
}