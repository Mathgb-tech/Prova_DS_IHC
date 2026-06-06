export default class Paciente {
    constructor({
        id,
        usuario_id,
        nome,
        cpf,
        telefone,
        email,
        data_nascimento,
        endereco
    }) {
        this.id = id;
        this.usuario_id = usuario_id;
        this.nome = nome;
        this.cpf = cpf;
        this.telefone = telefone;
        this.email = email;
        this.data_nascimento = data_nascimento;
        this.endereco = endereco;
    }
}
