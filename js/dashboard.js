const token = requireAuth();
mostrarUsuario();

async function carregarStats() {
    const res = await apiFetch('/api/dashboard/stats');
    if (!res) return;
    const data = await res.json();
    document.getElementById('totalPacientes').textContent = data.total_pacientes ?? '—';
    document.getElementById('sessoesHoje').textContent   = data.sessoes_hoje    ?? '—';
    document.getElementById('receitaMensal').textContent =
        data.receita_mensal != null ? 'R$ ' + Number(data.receita_mensal).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—';
    document.getElementById('pendencias').textContent    = data.pendencias       ?? '—';
}

async function carregarProximasSessoes() {
    const res = await apiFetch('/api/agenda/list');
    if (!res) return;
    const lista = await res.json();
    const tbody = document.getElementById('proximasSessoes');
    if (!lista.length) {
        tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted py-3">Nenhuma sessão encontrada.</td></tr>';
        return;
    }
    const statusClass = { confirmada: 'status-confirmada', pendente: 'status-pendente', cancelada: 'status-cancelada' };
    tbody.innerHTML = lista.slice(0, 8).map(s => `
        <tr>
            <td>${s.paciente_nome || s.paciente_id}</td>
            <td>${new Date(s.data_hora).toLocaleDateString('pt-BR')}</td>
            <td class="${statusClass[s.status] || ''}">${s.status}</td>
        </tr>`).join('');
}

carregarStats();
carregarProximasSessoes();