import supabase from "../config/supabase.js";

export default class ProntuarioRepository {

    async listar(filtros = {}) {
        let query = supabase
            .from("prontuarios")
            .select("*, pacientes(nome)")
            .order("data_sessao", { ascending: false });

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

    async criar(prontuario) {
        const { data, error } = await supabase
            .from("prontuarios")
            .insert(prontuario)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    async buscarPorId(id) {
        const { data, error } = await supabase
            .from("prontuarios")
            .select("*")
            .eq("id", id)
            .single();

        if (error) throw error;
        return data;
    }

    async deletar(id) {
        const { error } = await supabase
            .from("prontuarios")
            .delete()
            .eq("id", id);

        if (error) throw error;
        return true;
    }
}
