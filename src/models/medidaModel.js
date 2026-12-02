// const { buscarPermanencia } = require("../controllers/medidaController");
const { buscarAlertasUnidade } = require("../controllers/medidaController");
var database = require("../database/config");

/*function buscarUltimasMedidas(idAquario, limite_linhas) {
function buscarUltimasMedidas(idRefrigerador, limite_linhas) {

    var instrucaoSql = `Select m.temperatura, m.dt_hora from medida_temperatura as m where m.fk_sensor = ${idRefrigerador} limit ${limite_linhas}`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}*/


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

module.exports = {
    buscarMedidasEmTempoReal,
    buscarRefrigerador,
    buscarPermanencia,
    buscarAlertas,
    buscarAlertasUnidades
}
