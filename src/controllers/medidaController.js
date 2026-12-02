var medidaModel = require("../models/medidaModel");

function buscarPermanencia(req, res) {

  var sensor = req.body.idSensor;
    var unidade = req.body.idUnidade;
    console.log(`Recuperando medidas em tempo real`);

    medidaModel.buscarPermanencia(sensor,unidade).then(function (resultado) {
    
        if (resultado.length > 0) {
            res.json(
            resultado
           )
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

  var sensor = req.body.idSensor;
    var unidade = req.body.idUnidade;
    console.log(`Recuperando medidas em tempo real`);

    medidaModel.buscarMedidasEmTempoReal(sensor,unidade).then(function (resultado) {
    
        if (resultado.length > 0) {
            res.json(
            resultado
           )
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

    var refrigerador= 1;
    var unidade = 1;
    medidaModel.buscarAlertas(sensor,unidade).then(function (resultado) {
    
    medidaModel.buscarMedidasEmTempoReal(idUnidade, idRefrigerador).then(function (resultado) {
        if (resultado.length > 0) {
            res.json(
            resultado
           )
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        // console.log(erro);
        // console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        // res.status(500).json(erro.sqlMessage);
    });
}

function buscarAlertasUnidade(req,res){
    var unidade = req.body.idUnidade;

    medidaModel.buscarMedidasEmTempoReal(unidade, sensor).then(function (resultado) {
        console.log(`${sensor}, ${unidade}`)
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
    buscarMedidasEmTempoReal,
    buscarAlertas,
    buscarAlertasUnidade
    

function buscarUltimaMedida(req, res) {

    const limite_linhas = 1;

    var idRefrigerador = 1;
    var idUnidade = 1;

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

function buscarDadosTabela(req, res){
    var idUnidade = req.params.idUnidade;

    medidaModel.buscarDadosTabela(idUnidade).then(function(resultado){
        if(resultado.length > 0){
            res.status(200).json(resultado);
        } else{
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}


module.exports = {
    buscarUltimasMedidas,
    buscarMedidasEmTempoReal,
    buscarUltimaMedida,
    buscarDadosTabela
}