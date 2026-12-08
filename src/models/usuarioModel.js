var database = require("../database/config")

function autenticar(email, senha) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function entrar(): ", email, senha)
    var instrucaoSql = `SELECT * FROM vw_dados_usuario WHERE email = '${email}' AND senha = '${senha}';`;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function autenticarUnidadesAcesso(fkEmpresa, id_funcionario) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function entrar(): ", fkEmpresa)
    var instrucaoSql = `SELECT * FROM vw_funcionario_empresa WHERE fk_empresa = ${fkEmpresa} AND fk_funcionario = ${id_funcionario};`
    return database.executar(instrucaoSql);
}

function autenticarRefrigeradoresUnidades(fkEmpresa, idFuncionario) {
    var instrucaoSql = `SELECT * FROM refrigerador_Unidade 
    WHERE empresaId = ${fkEmpresa}
        AND fk_funcionario = ${idFuncionario}
        AND nivel > 1;
;`
    return database.executar(instrucaoSql);
}

// Coloque os mesmos parâmetros aqui. Vá para a var instrucaoSql
function cadastrar(nome, email, senha, cpf) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function cadastrar():", nome, email, senha, cpf);

    var instrucaoSql = `
        INSERT INTO funcionario (nome, email, senha, cpf) VALUES ('${nome}', '${email}', '${senha}', '${cpf}');
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function correlacionar(fk_unidade, fk_funcionario) {
console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function cadastrar(): ", fk_unidade,fk_funcionario);

var instrucaoSql = `INSERT INTO registro_funcionario (nivel, fk_unidade, fk_funcionario) Values
(2, ${fk_unidade}, ${fk_funcionario})`

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function AtivarCodigo(codigo_ativacao) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function codig_ativacao(): ", codigo_ativacao);

    var instrucaoSql = `SELECT e.*, u.Id as unidadeId FROM empresa e JOIN unidade u ON e.id = u.fk_empresa WHERE e.codigo_ativacao = '${codigo_ativacao}' LIMIT 1;`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);

}

function salvar(idFuncionario, senha) {
     var instrucaoSql = `
        UPDATE funcionario SET senha = '${senha}' WHERE id = ${idFuncionario};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function verificar(CPFF){
     var instrucaoSql = `
        SELECT id FROM funcionario
        WHERE cpf = '${CPFF}';
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function salvarAdm(idUsuario, permissao, unidade){
   var instrucaoSql = `
        UPDATE registro_funcionario
        SET
            nivel = ${permissao}
        WHERE fk_funcionario = ${idUsuario} AND fk_unidade = ${unidade};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    autenticar,
    cadastrar,
    AtivarCodigo,
    correlacionar,
    autenticarUnidadesAcesso,
    autenticarRefrigeradoresUnidades,
    salvar,
    verificar,
    salvarAdm

};