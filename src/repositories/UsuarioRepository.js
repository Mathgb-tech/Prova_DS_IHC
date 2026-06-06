import supabase from "../config/supabase.js";

export default class UsuarioRepository {

    async buscarPorEmail(email) {

        const { data, error } = await supabase

            .from("usuarios")

            .select("*")

            .eq("email", email)

            .maybeSingle();

        if (error) {
            throw error;
        }

        return data;
    }

    async buscarPorId(id) {

        const { data, error } = await supabase

            .from("usuarios")

            .select("*")

            .eq("id", id)

            .single();

        if (error) {
            throw error;
        }

        return data;
    }

    async criar(usuario) {

        const { data, error } = await supabase

            .from("usuarios")

            .insert(usuario)

            .select()

            .single();

        if (error) {
            throw error;
        }

        return data;
    }
}