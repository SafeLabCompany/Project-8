var express = require("express");
var router = express.Router();

var medidaController = require("../controllers/medidaController");

router.get("/ultimas/:idUnidade/:idRefrigerador", function (req, res) {
    medidaController.buscarUltimasMedidas(req, res);
});

router.get("/ultima/:idUnidade/:idRefrigerador", function (req, res) {
    medidaController.buscarUltimaMedida(req, res);
});

router.get("/tempo-real/:idUnidade/:idRefrigerador", function (req, res) {
    medidaController.buscarMedidasEmTempoReal(req, res);
});

router.get("/tabela/:idUnidade", function(req, res){
    medidaController.buscarDadosTabela(req,res);
});

router.get("/ultima/tempo-real/:idUnidade/:idRefrigerador", function (req, res) {
    medidaController.buscarUltimaMedida(req, res);
});

router.post("/ultimas-24", function ( req, res) {
    medidaController.buscarPermanencia( req,res);
})

router.post("/ultimosAlertas", function ( req, res) {
    medidaController.buscarAlertas( req,res);
})

router.post("/alertasUnidade",function(req,res){
    medidaController.buscarAlertasUnidade(req,res);
});

router.get("/temperaturaUnidade/:id_unidade", function(req, res){
medidaController.buscarTemperaturaUnidade(req, res)
})

router.get("/listaUltimosAlertas/:id_unidade", function(req, res){
    medidaController.buscarUltimosAlertas(req,res);
})

module.exports = router;