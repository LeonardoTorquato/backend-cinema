const express = require("express");
const router = express.Router();
const MovieController = require("../controllers/movies.controller");

router.get("/", MovieController.listar);
router.post("/", MovieController.cadastrar);
router.delete("/:id", MovieController.excluir);

module.exports = router;
