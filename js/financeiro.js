const token = requireAuth();
mostrarUsuario();

async function carregarPacientesSelect() {
    const res = await apiFetch('/api/pacientes/list');
    if (!res) return;
    const lista = await res.json();
    document.getElementById('paciente_id').innerHTML =
        '<option value="">Selecione o paciente</option>' +
        lista.map(p => `<option value="${p.id}">${p.nome}</option>`).join('');
}

async function carregarFinanceiro() {
    const res = await apiFetch('/api/financeiro/list');
    if (!res) return;
    const lista = await res.json();

    let total = 0, pagas = 0, aReceber = 0, inadimplentes = 0;
    lista.forEach(f => {
        if (f.status === 'pago') { total += Number(f.valor); pagas++; }
        else if (f.status === 'pendente') { aReceber += Number(f.valor); inadimplentes++; }
    });

    document.getElementById('receitaMes').textContent  = 'R$ ' + total.toLocaleString('pt-BR', {minimumFractionDigits:2});
    document.getElementById('sessoesPagas').textContent = pagas;
    document.getElementById('aReceber').textContent    = 'R$ ' + aReceber.toLocaleString('pt-BR', {minimumFractionDigits:2});
    document.getElementById('inadimplentes').textContent = inadimplentes;

    const tbody = document.getElementById('listaFinanceiro');
    if (!lista.length) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-3">Nenhum lançamento encontrado.</td></tr>';
        return;
    }
    tbody.innerHTML = lista.map(f => `
        <tr>
            <td>${f.paciente_nome || f.paciente_id}</td>
            <td>${f.data_pagamento ? new Date(f.data_pagamento).toLocaleDateString('pt-BR') : '—'}</td>
            <td>R$ ${Number(f.valor).toLocaleString('pt-BR', {minimumFractionDigits:2})}</td>
            <td>${f.forma_pagamento || '—'}</td>
            <td class="${f.status === 'pago' ? 'status-confirmada' : 'status-pendente'}">${f.status === 'pago' ? 'Pago' : 'Pendente'}</td>
        </tr>`).join('');
}

document.getElementById('formFinanceiro').addEventListener('submit', async e => {
    e.preventDefault();
    const body = {
        paciente_id:     document.getElementById('paciente_id').value,
        valor:           document.getElementById('valor').value,
        data_pagamento:  document.getElementById('data_pagamento').value,
        forma_pagamento: document.getElementById('forma_pagamento').value,
        status: 'pago'
    };
    const res = await apiFetch('/api/financeiro/create', { method: 'POST', body: JSON.stringify(body) });
    if (res && res.ok) {
        toast('Pagamento registrado!');
        e.target.reset();
        carregarFinanceiro();
    } else {
        const err = res ? await res.json() : {};
        toast(err.error || 'Erro ao registrar.', 'danger');
    }
});

carregarPacientesSelect();
carregarFinanceiro();