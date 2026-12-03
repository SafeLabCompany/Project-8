var database = require("../database/config");

function buscarTemperatura(fkUnidade) {
  var instrucaoSql = ` SELECT r.id, m.temperatura, TIME(m.dt_hora) as Horario FROM refrigerador AS r
    JOIN sensor AS s
      ON s.fk_refrigerador = r.id
    JOIN medida_temperatura AS m
        ON m.fk_sensor = s.id
    WHERE r.fk_unidade = ${fkUnidade} ORDER BY dt_hora desc;`;
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql)
}

function buscarUltimasMedidas(idUnidade, idRefrigerador, limite_linhas) {

    var instrucaoSql = `select * from vw_ultimos_registros WHERE id_unidade = ${idUnidade} AND id_refrigerador = ${idRefrigerador} ORDER BY momento DESC LIMIT ${limite_linhas};`

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}
}

function buscarMedidasEmTempoReal(fkSensor, fkUnidade) {

    var instrucaoSql = `SELECT * FROM vw_captura_horario WHERE ${fkSensor} = fk_sensor AND fk_unidade = ${fkUnidade} ORDER BY Horario DESC LIMIT 7;`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarRefrigerador(fkUnidade){
    var instrucaoSql = `SELECT * FROM vw_refrigerador_unidade WHERE fk_unidade = ${fkUnidade};`;

    
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarPermanencia(fkSensor,fkUnidade){
   var instrucaoSql =  `SELECT * FROM vw_temperatura_alerta WHERE fk_sensor = ${fkSensor} AND fk_unidade = ${fkUnidade};`;

   
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarAlertas(fkSensor,fkUnidade){
   var instrucaoSql =`SELECT * FROM vw_alertas WHERE fk_sensor = ${fkSensor} AND fk_unidade = ${fkUnidade};`;
         
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarAlertasUnidades(fkUnidade){
     var instrucaoSql = `SELECT * FROM vw_refrigerador_alerta WHERE fk_unidade = ${fkUnidade};`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);

}

function buscarUltimosAlertas(fkUnidade, limite_linhas){
        var instrucaoSql = `SELECT *
                            FROM vw_ultimos_alertas
                            WHERE fk_unidade = ${fkUnidade}
                            ORDER BY status = 'Pendente' DESC, minutos_atras ASC
                            LIMIT ${limite_linhas};
                        `
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);                        
}


function buscarDadosTabela(idUnidade){
    var instrucaoSql = `select * from vw_dados_tabela where id = ${idUnidade};`
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarMedidasEmTempoReal,
    buscarRefrigerador,
    buscarPermanencia,
    buscarAlertas,
    buscarAlertasUnidades,
    buscarTemperatura,
    buscarUltimasMedidas,
    buscarUltimosAlertas,
    buscarUltimasMedidas,
    buscarDadosTabela
}
