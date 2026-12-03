var database = require("../database/config");
function buscarKPISelect(fkUnidade) {
  var instrucaoSql = ` 
  SELECT id, nome, temperatura, minutos_atras, status
    FROM kpi_refrigeradores_1
  WHERE fk_unidade = ${fkUnidade} COLLATE utf8mb4_0900_ai_ci
    AND (temperatura < 2 OR temperatura > 8)
  ORDER BY status = ("Pendente" COLLATE utf8mb4_unicode_ci) DESC, 
  minutos_atras DESC LIMIT 1;`;
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql)
}

module.exports = {
  buscarKPISelect
}