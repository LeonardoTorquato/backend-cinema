const supabase = require("../config/supabase");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports = {
    async register(req, res) {
        const { nome, email, senha } = req.body;

        const hash = await bcrypt.hash(senha, 10);

        const { error } = await supabase
            .from("users")
            .insert([{ nome, email, senha: hash }]);

        if (error) return res.status(400).json({ error: error.message });

        res.json({ message: "Usuário cadastrado!" });
    },

    async login(req, res) {
        const { email, senha } = req.body;

        const { data: usuarios, error } = await supabase
            .from("users")
            .select("*")
            .eq("email", email);

        if (error || usuarios.length === 0)
            return res.status(400).json({ error: "Usuário não encontrado." });

        const usuario = usuarios[0];

        const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
        if (!senhaCorreta)
            return res.status(401).json({ error: "Senha incorreta." });

        const token = jwt.sign(
            { id: usuario.id, email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login realizado!",
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        });
    }
};
