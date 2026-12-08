var database = require("../database/config");
function buscarKPISelect(fkUnidade) {
  var instrucaoSql = ` 
  SELECT id, nome, temperatura, minutos_atras, status
    FROM kpi_refrigeradores_1
  WHERE 
    fk_unidade = ${fkUnidade} COLLATE utf8mb4_0900_ai_ci
    AND (temperatura < 2 OR temperatura > 8)
  ORDER BY status = ("Pendente" COLLATE utf8mb4_unicode_ci) DESC, 
  minutos_atras DESC LIMIT 1;`;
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
  buscarUnidadeSelect,
  buscarUnidadeTempo
}