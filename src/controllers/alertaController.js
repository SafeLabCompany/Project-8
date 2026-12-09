var alertaModel = require("../models/alertaModel");

function buscarKPI(req, res) {
  const idUnidade = req.params.idUnidade;
  let fkSensor = "";

  alertaModel.buscarKPISelect(idUnidade).then( (resultados) => {
    if (!resultados || resultados.length == 0) {
        return res.status(404).json({ message: "Nenhum dado retornado" });
    }
    fkSensor = resultados[0].id_sensor;
    alertaModel.buscarKPISelectAtual(fkSensor).then((resposta) =>{
    if (!resposta || resposta.length == 0) {
      return res.status(404).json({ message: "Nenhum dado retornado" });
    }

    let temperatura = resposta[0].temperatura;

    if(temperatura >= 2 && temperatura <= 8){
      resultados[0].status = 'Resolvido';
    } else{
      resultados[0].status = 'Em aberto'
    }

    return res.status(200).json(resultados);})
  }).catch((erro)=>{
     console.error(erro.message);
    return res.status(500).json({ error: erro.message });
  })
}

function buscarUnidade(req, res) {
  const idUnidade = req.params.idUnidade
  alertaModel.buscarUnidadeSelect(idUnidade).then((resultados)=>{
    if (!resultados || resultados.length == 0) {
        return res.status(404).json({ message: "Nenhum dado retornado" });
      }
      return res.status(200).json(resultados);
  }).catch((erro)=>{
     console.error(erro.message);
    return res.status(500).json({ error: erro.message });
  })
}

function buscarTempo(req, res) {
  const idUnidade = req.params.idUnidade
  alertaModel.buscarUnidadeTempo(idUnidade).then((resultados)=>{
    if (!resultados || resultados.length == 0) {
        return res.status(200).json({ message: "Nenhum dado retornado", state: 2 });
      }
      return res.status(200).json(resultados);
  }).catch((erro)=>{
     console.error(erro.message);
    return res.status(500).json({ error: erro.message });
  })
}

module.exports = {
  buscarKPI,
  buscarUnidade,
  buscarTempo
}