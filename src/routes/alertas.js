var express = require("express");
var router = express.Router();

var alertaController = require("../controllers/alertaController");

router.get("/buscarKPI/:idUnidade", function (req, res) {
    alertaController.buscarKPI(req, res);
});

router.get("/estadoUnidade/:idUnidade", function (req, res) {
    alertaController.buscarUnidade(req, res);
});

router.get("/tempoUnidade/:idUnidade", function (req, res) {
    alertaController.buscarTempo(req, res);
});

module.exports = router;