var medidaModel = require("../models/medidaModel");

function buscarPermanencia(req, res) {

    var sensor = req.body.idSensor;
    var sensor = req.body.idSensor;
    var unidade = req.body.idUnidade;
    console.log(`Recuperando medidas em tempo real`);

    medidaModel.buscarPermanencia(sensor, unidade).then(function (resultado) {

        if (resultado.length > 0) {
            res.json(resultado)
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        // console.log(erro);
        // console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        // res.status(500).json(erro.sqlMessage);
    });
}

function buscarMedidasEmTempoReal(req, res) {

    var refrigerador = req.params.idRefrigerador;
    console.log('Id do refrigerador no controller')
    console.log(refrigerador)
    var unidade = req.params.idUnidade;
    console.log(`Recuperando medidas em tempo real`);

    medidaModel.buscarMedidasEmTempoReal(refrigerador, unidade).then(function (resultado) {
    
        if (resultado.length > 0) {
            res.json(resultado)
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        // console.log(erro);
        // console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        // res.status(500).json(erro.sqlMessage);
    });
}

function buscarAlertas(req, res) {
  var sensor = req.body.idSensor;
  var unidade = req.body.idUnidade;
  console.log(`Recuperando medidas em tempo real`);

  medidaModel.buscarAlertas(sensor,unidade).then(function (resultado){
      if (resultado.length > 0) {
          res.json(resultado)
      } else {
          res.status(204).send("Nenhum resultado encontrado!")
      }
  }).catch(function (erro) {
      // console.log(erro);
      // console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
      // res.status(500).json(erro.sqlMessage);
  })
}

function buscarAlertasUnidade(req, res) {
function buscarAlertasUnidade(req, res) {
    var unidade = req.body.idUnidade;

    medidaModel.buscarAlertasUnidades(unidade).then(function (resultado) {
    medidaModel.buscarAlertasUnidades(unidade).then(function(resultado){
        if (resultado.length > 0) {
            res.json(resultado);
        } else {
            res.json(resultado = []);
        }
    }).catch(function (erro) {
        console.log(erro);
        res.status(500).json(erro.sqlMessage);
    });

}



module.exports = {
    buscarPermanencia,
    buscarAlertas,
    buscarAlertasUnidade,
    buscarMedidasEmTempoReal
      res.json(resultado);
    } else {
      res.json(resultado = []);
    }
  }).catch(function (erro) {
    console.log(erro);
    res.status(500).json(erro.sqlMessage);
  });
}

function buscarUltimaMedida(req, res) {
    const limite_linhas = 1;

    var idRefrigerador = req.params.idRefrigerador;
    var idUnidade = req.params.idUnidade;

    console.log(`Recuperando as ultimas ${limite_linhas} medidas`);

    medidaModel.buscarUltimasMedidas(idUnidade, idRefrigerador, limite_linhas).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarUltimasMedidas(req, res) {

    const limite_linhas = 7;

    var idRefrigerador = req.params.idRefrigerador;
    var idUnidade = req.params.idUnidade;

    console.log(`Recuperando as ultimas ${limite_linhas} medidas`);

    medidaModel.buscarUltimasMedidas(idUnidade, idRefrigerador, limite_linhas).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarDadosTabela(req, res) {
    var idUnidade = req.params.idUnidade;

    medidaModel.buscarDadosTabela(idUnidade).then(function (resultado) {
        if (resultado.length > 0){
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarTemperaturaUnidade(req, res){
  const idUnidade = req.params.id_unidade;
  medidaModel.buscarTemperatura(idUnidade).then(function(resultado){
    if (resultado.length > 0) {
      res.status(200).json(resultado)
    } else(
      res.status(204).send("Nenhum resultado encontrado")
    )
  }).catch((erro)=>{
    console.log(erro);
    console.log("Erro ao procurar a temperatura da unidade");
    res.status(500).json(erro.sqlMessage);
  })
}

function buscarUltimasMedidas(req, res) {

    const limite_linhas = 7;

    var idRefrigerador = req.params.idRefrigerador;
    var idUnidade = req.params.idUnidade;

    console.log(`Recuperando as ultimas ${limite_linhas} medidas`);

    medidaModel.buscarUltimasMedidas(idUnidade, idRefrigerador, limite_linhas).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarUltimosAlertas(req, res){
    const limite_linhas = 5;
    const fk_unidade = req.params.id_unidade;

    console.log(`Recuperando ultimos ${limite_linhas} alertas`);

    medidaModel.buscarUltimosAlertas(fk_unidade, limite_linhas).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarTemperaturaUnidade(req, res){
  const idUnidade = req.params.id_unidade;
  medidaModel.buscarTemperatura(idUnidade).then(function(resultado){
    if (resultado.length > 0) {
      res.status(200).json(resultado)
    } else(
      res.status(204).send("Nenhum resultado encontrado")
    )
  }).catch((erro)=>{
    console.log(erro);
    console.log("Erro ao procurar a temperatura da unidade");
    res.status(500).json(erro.sqlMessage);
  })
}

function buscarUltimasMedidas(req, res) {

    const limite_linhas = 7;

    var idRefrigerador = req.params.idRefrigerador;
    var idUnidade = req.params.idUnidade;

    console.log(`Recuperando as ultimas ${limite_linhas} medidas`);

    medidaModel.buscarUltimasMedidas(idUnidade, idRefrigerador, limite_linhas).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarUltimosAlertas(req, res){
    const limite_linhas = 5;
    const fk_unidade = req.params.id_unidade;

    console.log(`Recuperando ultimos ${limite_linhas} alertas`);

    medidaModel.buscarUltimosAlertas(fk_unidade, limite_linhas).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarTemperaturaUnidade(req, res) {
    const idUnidade = req.params.id_unidade;
    medidaModel.buscarTemperatura(idUnidade).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado)
        } else (
            res.status(204).send("Nenhum resultado encontrado")
        )
    }).catch((erro) => {
        console.log(erro);
        console.log("Erro ao procurar a temperatura da unidade");
        res.status(500).json(erro.sqlMessage);
    })
}

function buscarUltimasMedidas(req, res) {

    const limite_linhas = 7;

    var idRefrigerador = req.params.idRefrigerador;
    var idUnidade = req.params.idUnidade;

    console.log(`Recuperando as ultimas ${limite_linhas} medidas`);

    medidaModel.buscarUltimasMedidas(idUnidade, idRefrigerador, limite_linhas).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

module.exports = {
  buscarPermanencia,
  buscarAlertas,
  buscarAlertasUnidade,
  buscarMedidasEmTempoReal,
  buscarUltimaMedida,
  buscarDadosTabela,
  buscarTemperaturaUnidade,
  buscarUltimasMedidas,
  buscarUltimosAlertas
}