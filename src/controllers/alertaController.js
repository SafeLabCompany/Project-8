var alertaModel = require("../models/alertaModel");

function buscarKPI(req, res) {
  const idUnidade = req.params.idUnidade
  alertaModel.buscarKPISelect(idUnidade).then((resultados)=>{
    if (!resultados || resultados.length == 0) {
        return res.status(404).json({ message: "Nenhum dado retornado" });
      }
      return res.status(200).json(resultados);
  }).catch((erro)=>{
     console.error(erro.message);
    return res.status(500).json({ error: erro.message });
  })
}

module.exports = {
  buscarKPI
}