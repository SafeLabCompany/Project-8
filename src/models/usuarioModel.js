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

function autenticarRefrigeradoresUnidades(fkEmpresa) {
    var instrucaoSql = `SELECT * FROM vw_refrigerador_unidade WHERE id = ${fkEmpresa} ORDER BY fk_unidade;`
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

var instrucaoSql = `INSERT INTO registro_funcionario (fk_unidade, fk_funcionario) Values
(${fk_unidade}, ${fk_funcionario})`

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function AtivarCodigo(codigo_ativacao) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function codig_ativacao(): ", codigo_ativacao);

    var instrucaoSql = `SELECT * FROM vw_empresa_unidade WHERE codigo_ativacao = '${codigo_ativacao};`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);

}

module.exports = {
    autenticar,
    cadastrar,
    AtivarCodigo,
    correlacionar,
    autenticarUnidadesAcesso,
    autenticarRefrigeradoresUnidades
};