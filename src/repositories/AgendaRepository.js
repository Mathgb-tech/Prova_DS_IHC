import supabase from "../config/supabase.js";

export default class AgendaRepository {

    async listar(filtros = {}) {
        let query = supabase
            .from("agendamentos")
            .select("*, pacientes(nome, email), psicologos(nome)")
            .order("data_hora", { ascending: true });

        if (filtros.paciente_id) {
            query = query.eq("paciente_id", filtros.paciente_id);
        }
        if (filtros.psicologo_id) {
            query = query.eq("psicologo_id", filtros.psicologo_id);
        }

        const { data, error } = await query;
        if (error) throw error;
        return data;
    }

    async buscarPorId(id) {
        const { data, error } = await supabase
            .from("agendamentos")
            .select("*")
            .eq("id", id)
            .single();

        if (error) throw error;
        return data;
    }

    async criar(agendamento) {
        const { data, error } = await supabase
            .from("agendamentos")
            .insert(agendamento)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    async atualizar(id, campos) {
        const { data, error } = await supabase
            .from("agendamentos")
            .update(campos)
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    async deletar(id) {
        const { error } = await supabase
            .from("agendamentos")
            .delete()
            .eq("id", id);

        if (error) throw error;
        return true;
    }
}
