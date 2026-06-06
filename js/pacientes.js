const token = requireAuth();
mostrarUsuario();

let pacienteEditandoId = null;

async function carregarPacientes(filtro = '') {
    const res = await apiFetch('/api/pacientes/list');
    if (!res) return;
    const lista = await res.json();
    const tbody = document.getElementById('listaPacientes');
    const filtrado = lista.filter(p => p.nome.toLowerCase().includes(filtro.toLowerCase()));
    if (!filtrado.length) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-3">Nenhum paciente encontrado.</td></tr>';
        return;
    }
    tbody.innerHTML = filtrado.map(p => `
        <tr>
            <td>${p.nome}</td>
            <td>${p.cpf || '—'}</td>
            <td>${p.telefone || '—'}</td>
            <td>${p.email || '—'}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1" onclick="editarPaciente('${p.id}','${p.nome}','${p.cpf||''}','${p.data_nascimento||''}','${p.telefone||''}','${p.email||''}','${p.endereco||''}')">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deletarPaciente('${p.id}')">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>`).join('');
}

function editarPaciente(id, nome, cpf, nasc, tel, email, end) {
    pacienteEditandoId = id;
    document.getElementById('nome').value           = nome;
    document.getElementById('cpf').value            = cpf;
    document.getElementById('data_nascimento').value = nasc ? nasc.split('T')[0] : '';
    document.getElementById('telefone').value       = tel;
    document.getElementById('email').value          = email;
    document.getElementById('endereco').value       = end;
    document.querySelector('#formPaciente button[type=submit]').textContent = 'Salvar alterações';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deletarPaciente(id) {
    if (!confirm('Remover este paciente?')) return;
    const res = await apiFetch(`/api/pacientes/delete?id=${id}`, { method: 'DELETE' });
    if (res && res.ok) { toast('Paciente removido.'); carregarPacientes(); }
    else toast('Erro ao remover.', 'danger');
}

document.getElementById('formPaciente').addEventListener('submit', async e => {
    e.preventDefault();
    const body = {
        nome: document.getElementById('nome').value,
        cpf: document.getElementById('cpf').value,
        data_nascimento: document.getElementById('data_nascimento').value,
        telefone: document.getElementById('telefone').value,
        email: document.getElementById('email').value,
        endereco: document.getElementById('endereco').value
    };
    let res;
    if (pacienteEditandoId) {
        res = await apiFetch(`/api/pacientes/update?id=${pacienteEditandoId}`, { method: 'PUT', body: JSON.stringify(body) });
    } else {
        res = await apiFetch('/api/pacientes/create', { method: 'POST', body: JSON.stringify(body) });
    }
    if (res && res.ok) {
        toast(pacienteEditandoId ? 'Paciente atualizado!' : 'Paciente cadastrado!');
        pacienteEditandoId = null;
        e.target.reset();
        document.querySelector('#formPaciente button[type=submit]').textContent = 'Cadastrar';
        carregarPacientes();
    } else {
        const err = res ? await res.json() : {};
        toast(err.error || 'Erro ao salvar.', 'danger');
    }
});

document.getElementById('busca').addEventListener('input', e => carregarPacientes(e.target.value));

carregarPacientes();