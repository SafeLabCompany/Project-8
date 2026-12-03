var express = require("express");
var router = express.Router();

var alertaController = require("../controllers/alertaController");

router.get("/buscarKPI/:idUnidade", function (req, res) {
    alertaController.buscarKPI(req, res);
});

module.exports = router;