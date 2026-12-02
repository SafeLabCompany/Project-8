var express = require("express");
var router = express.Router();

var usuarioController = require("../controllers/usuarioController");

router.post("/cadastrar", function (req, res) {
    usuarioController.cadastrar(req, res);
})

router.post("/autenticar", function (req, res) {
    usuarioController.autenticar(req, res);
});

router.post("/salvar", function(req, res) {
    usuarioController.salvar(req, res)
})


router.post("/verificar", function(req, res){
    usuarioController.verificar(req, res)
})

router.post("/salvarAdm", function(req, res){
    usuarioController.salvarAdm(req, res)
})

module.exports = router;