const token = requireAuth();
mostrarUsuario();

async function carregarPacientesSelect(selId) {
    const res = await apiFetch('/api/pacientes/list');
    if (!res) return;
    const lista = await res.json();
    const opt = '<option value="">Selecione o paciente</option>' +
        lista.map(p => `<option value="${p.id}">${p.nome}</option>`).join('');
    document.getElementById(selId).innerHTML = opt;
    const filtro = document.getElementById('filtroPaciente');
    if (filtro) filtro.innerHTML = '<option value="">Todos os pacientes</option>' +
        lista.map(p => `<option value="${p.id}">${p.nome}</option>`).join('');
}

async function carregarProntuarios(pacienteId = '') {
    const res = await apiFetch('/api/prontuarios/list');
    if (!res) return;
    let lista = await res.json();
    if (pacienteId) lista = lista.filter(p => p.paciente_id === pacienteId);
    const tbody = document.getElementById('listaProntuarios');
    if (!lista.length) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-3">Nenhum registro encontrado.</td></tr>';
        return;
    }
    tbody.innerHTML = lista.map(p => `
        <tr>
            <td>${p.paciente_nome || p.paciente_id}</td>
            <td>${p.data_sessao ? new Date(p.data_sessao).toLocaleDateString('pt-BR') : '—'}</td>
            <td>${p.diagnostico || '—'}</td>
            <td style="max-width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.anotacoes}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1" title="Ver completo" onclick="verProntuario(${JSON.stringify(p).replace(/"/g,'&quot;')})">
                    <i class="bi bi-eye"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deletarProntuario('${p.id}')">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>`).join('');
}

function verProntuario(p) {
    document.getElementById('paciente_id').value  = p.paciente_id;
    document.getElementById('data_sessao').value  = p.data_sessao ? p.data_sessao.split('T')[0] : '';
    document.getElementById('diagnostico').value  = p.diagnostico || '';
    document.getElementById('anotacoes').value    = p.anotacoes;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deletarProntuario(id) {
    if (!confirm('Remover este prontuário?')) return;
    const res = await apiFetch(`/api/prontuarios/delete?id=${id}`, { method: 'DELETE' });
    if (res && res.ok) { toast('Prontuário removido.'); carregarProntuarios(); }
    else toast('Erro ao remover.', 'danger');
}

document.getElementById('formProntuario').addEventListener('submit', async e => {
    e.preventDefault();
    const body = {
        paciente_id:  document.getElementById('paciente_id').value,
        data_sessao:  document.getElementById('data_sessao').value,
        diagnostico:  document.getElementById('diagnostico').value,
        anotacoes:    document.getElementById('anotacoes').value
    };
    const res = await apiFetch('/api/prontuarios/create', { method: 'POST', body: JSON.stringify(body) });
    if (res && res.ok) {
        toast('Prontuário salvo!');
        e.target.reset();
        carregarProntuarios();
    } else {
        const err = res ? await res.json() : {};
        toast(err.error || 'Erro ao salvar.', 'danger');
    }
});

document.getElementById('filtroPaciente').addEventListener('change', e => carregarProntuarios(e.target.value));

carregarPacientesSelect('paciente_id');
carregarProntuarios();