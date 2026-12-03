var database = require("../database/config");

function cadastrar (id, titulo, cep, numero_endereco, fk_empresa) {
  console.log("ACESSEI O UNIDADE MODEL:", titulo, cep, numero_endereco, fk_empresa);
  var instrucaoSql = `
  INSERT INTO unidade (id, titulo, cep, numero_endereco, fk_empresa) VALUES 
  (${id+1},'${titulo}', '${cep}',${numero_endereco}, ${fk_empresa});
  `;
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarUni() {
  var instrucaoSql = ` SELECT id FROM unidade ORDER BY id DESC;`;
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarRefri(fk_empresa) {
    console.log("ACESSEI O UNIDADE MODEL:", fk_empresa);

    var instrucaoSql = `SELECT * FROM vw_refrigerador_unidade WHERE fk_empresa = ${fk_empresa};`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
  cadastrar,
  buscarRefri,
  buscarUni
};