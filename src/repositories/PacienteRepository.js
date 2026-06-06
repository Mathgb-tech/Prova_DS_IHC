import supabase from "../config/supabase.js";

export default class PacienteRepository {

    async listar() {
        const { data, error } = await supabase
            .from("pacientes")
            .select("*")
            .order("nome", { ascending: true });

        if (error) throw error;
        return data;
    }

    async buscarPorId(id) {
        const { data, error } = await supabase
            .from("pacientes")
            .select("*")
            .eq("id", id)
            .single();

        if (error) throw error;
        return data;
    }

    async buscarPorUsuarioId(usuario_id) {
        const { data, error } = await supabase
            .from("pacientes")
            .select("*")
            .eq("usuario_id", usuario_id)
            .maybeSingle();

        if (error) throw error;
        return data;
    }

    async criar(paciente) {
        const { data, error } = await supabase
            .from("pacientes")
            .insert(paciente)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    async atualizar(id, campos) {
        const { data, error } = await supabase
            .from("pacientes")
            .update(campos)
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    async deletar(id) {
        const { error } = await supabase
            .from("pacientes")
            .delete()
            .eq("id", id);

        if (error) throw error;
        return true;
    }
}
