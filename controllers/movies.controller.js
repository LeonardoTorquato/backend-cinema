const supabase = require("../config/supabase");

module.exports = {
    async listar(req, res) {
        const { data, error } = await supabase.from("movies").select("*");

        if (error) return res.status(400).json({ error: error.message });

        return res.json(data);
    },

    async cadastrar(req, res) {
        const { titulo, ano, genero, nota, imagem, sinopse } = req.body;

        const { error } = await supabase
            .from("movies")
            .insert([{ titulo, ano, genero, nota, imagem, sinopse }]);

        if (error) return res.status(400).json({ error: error.message });

        return res.json({ message: "Filme cadastrado!" });
    },

    async excluir(req, res) {
        const { id } = req.params;

        const { error } = await supabase
            .from("movies")
            .delete()
            .eq("id", id);

        if (error) return res.status(400).json({ error: error.message });

        return res.json({ message: "Filme excluído!" });
    }
};
