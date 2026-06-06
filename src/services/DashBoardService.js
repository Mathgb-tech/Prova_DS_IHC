import DashboardRepository from "../repositories/DashboardRepository.js";

export default class DashBoardService {

    constructor() {
        this.repository = new DashboardRepository();
    }

    async obterStats() {
        const [
            totalPacientes,
            agendamentosHoje,
            agendamentosPendentes,
            totalProntuarios
        ] = await Promise.all([
            this.repository.contarPacientes(),
            this.repository.contarAgendamentosHoje(),
            this.repository.contarAgendamentosPendentes(),
            this.repository.contarProntuarios()
        ]);

        return {
            total_pacientes: totalPacientes,
            sessoes_hoje: agendamentosHoje,
            receita_mensal: 0,
            pendencias: agendamentosPendentes,
            total_prontuarios: totalProntuarios
        };
    }
}
