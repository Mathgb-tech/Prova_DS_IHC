import supabase from "../config/supabase.js";

export default class DashboardRepository {

    async contarPacientes() {
        const { count, error } = await supabase
            .from("pacientes")
            .select("*", { count: "exact", head: true });

        if (error) throw error;
        return count ?? 0;
    }

    async contarAgendamentosHoje() {
        const hoje = new Date().toISOString().split("T")[0];

        const { count, error } = await supabase
            .from("agendamentos")
            .select("*", { count: "exact", head: true })
            .gte("data_hora", `${hoje}T00:00:00`)
            .lte("data_hora", `${hoje}T23:59:59`);

        if (error) throw error;
        return count ?? 0;
    }

    async contarAgendamentosPendentes() {
        const { count, error } = await supabase
            .from("agendamentos")
            .select("*", { count: "exact", head: true })
            .in("status", ["PENDENTE", "pendente"]);

        if (error) throw error;
        return count ?? 0;
    }

    async contarProntuarios() {
        const { count, error } = await supabase
            .from("prontuarios")
            .select("*", { count: "exact", head: true });

        if (error) throw error;
        return count ?? 0;
    }
}
