const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/users.routes");
const movieRoutes = require("./routes/movies.routes");

const app = express();

app.use(cors());
app.use(express.json());

// rotas
app.use("/users", userRoutes);
app.use("/movies", movieRoutes);

// rota simples para testar
app.get("/", (req, res) => {
    res.send("Backend CineBox funcionando!");
});

// porta fornecida pelo Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
