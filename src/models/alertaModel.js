var database = require("../database/config");
function buscarKPISelect(fkUnidade) {
  var instrucaoSql = ` 
  select * from vw_ultimo_critico
  where id_unidade = ${fkUnidade}
  order by id desc
  limit 1;`;
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql)
}

function buscarKPISelectAtual(fkSensor){
  var instrucaoSql = ` 
  select * from medida_temperatura where fk_sensor = ${fkSensor} order by dt_hora desc limit 1;`;
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql)
}

function buscarUnidadeSelect(fkUnidade) {
  var instrucaoSql = `
    SELECT
      SUM(status = 'ALERTA') AS em_risco,	
      SUM(status = 'OK' AND (temperatura < 3 OR temperatura > 7)) AS em_atencao,
      SUM(status = 'OK' AND temperatura BETWEEN 3 AND 7) AS ideais
  FROM vw_dados_tabela WHERE id = ${fkUnidade};
  `
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql)
}

function buscarUnidadeTempo(fkUnidade) {
  var instrucaoSql = `
    SELECT * FROM vw_alerta_temperatura WHERE fk_unidade = ${fkUnidade};
  `

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql)
}

module.exports = {
  buscarKPISelect,
  buscarKPISelectAtual,
  buscarUnidadeSelect,
  buscarUnidadeTempo
}