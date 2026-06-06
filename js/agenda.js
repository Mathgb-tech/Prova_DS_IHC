const token = requireAuth();
mostrarUsuario();

let agendaEditandoId = null;

async function carregarPacientesSelect() {
    const res = await apiFetch('/api/pacientes/list');
    if (!res) return;
    const lista = await res.json();
    const sel = document.getElementById('paciente_id');
    sel.innerHTML = '<option value="">Selecione o paciente</option>' +
        lista.map(p => `<option value="${p.id}">${p.nome}</option>`).join('');
}

async function carregarAgendamentos() {
    const res = await apiFetch('/api/agenda/list');
    if (!res) return;
    const lista = await res.json();
    const tbody = document.getElementById('listaAgendamentos');
    if (!lista.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-3">Nenhum agendamento encontrado.</td></tr>';
        return;
    }
    const statusClass = { confirmada: 'status-confirmada', pendente: 'status-pendente', cancelada: 'status-cancelada' };
    tbody.innerHTML = lista.map(a => {
        const dt = new Date(a.data_hora);
        return `<tr>
            <td>${a.paciente_nome || a.paciente_id}</td>
            <td>${dt.toLocaleDateString('pt-BR')}</td>
            <td>${dt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</td>
            <td class="${statusClass[a.status] || ''}">${a.status}</td>
            <td>${a.observacoes || '—'}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1" onclick="editarAgendamento(${JSON.stringify(a).replace(/"/g,'&quot;')})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deletarAgendamento('${a.id}')">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>`;
    }).join('');
}

function editarAgendamento(a) {
    agendaEditandoId = a.id;
    document.getElementById('paciente_id').value  = a.paciente_id;
    document.getElementById('data_hora').value    = a.data_hora ? a.data_hora.slice(0, 16) : '';
    document.getElementById('status').value       = a.status;
    document.getElementById('observacoes').value  = a.observacoes || '';
    document.querySelector('#formAgendamento button[type=submit]').textContent = 'Salvar alterações';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deletarAgendamento(id) {
    if (!confirm('Remover este agendamento?')) return;
    const res = await apiFetch(`/api/agenda/delete?id=${id}`, { method: 'DELETE' });
    if (res && res.ok) { toast('Agendamento removido.'); carregarAgendamentos(); }
    else toast('Erro ao remover.', 'danger');
}

document.getElementById('formAgendamento').addEventListener('submit', async e => {
    e.preventDefault();
    const body = {
        paciente_id: document.getElementById('paciente_id').value,
        data_hora:   document.getElementById('data_hora').value,
        status:      document.getElementById('status').value,
        observacoes: document.getElementById('observacoes').value
    };
    let res;
    if (agendaEditandoId) {
        res = await apiFetch(`/api/agenda/update?id=${agendaEditandoId}`, { method: 'PUT', body: JSON.stringify(body) });
    } else {
        res = await apiFetch('/api/agenda/create', { method: 'POST', body: JSON.stringify(body) });
    }
    if (res && res.ok) {
        toast(agendaEditandoId ? 'Agendamento atualizado!' : 'Agendamento criado!');
        agendaEditandoId = null;
        e.target.reset();
        document.querySelector('#formAgendamento button[type=submit]').textContent = 'Agendar';
        carregarAgendamentos();
    } else {
        const err = res ? await res.json() : {};
        toast(err.error || 'Erro ao salvar.', 'danger');
    }
});

carregarPacientesSelect();
carregarAgendamentos();