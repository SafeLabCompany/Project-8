var database = require("../database/config")

function autenticar(email, senha) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function entrar(): ", email, senha)
    var instrucaoSql = `
        SELECT * FROM dados_funcionario AS d WHERE d.email = '${email}' AND d.senha = '${senha}';
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function autenticarUnidadesAcesso(fkEmpresa, id_funcionario) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function entrar(): ", fkEmpresa)
    var instrucaoSql = `SELECT * FROM unidades_acesso AS d WHERE d.fk_empresa = ${fkEmpresa} AND d.fk_funcionario = ${id_funcionario};`
    return database.executar(instrucaoSql);
}

function autenticarRefrigeradoresUnidades(fkEmpresa) {
    var instrucaoSql = `SELECT r.id, r.fk_unidade FROM empresa AS e
                        JOIN unidade AS u
                        ON u.fk_empresa = e.id
                        JOIN refrigerador AS r
                        ON r.fk_unidade = u.id
                        WHERE e.id = ${fkEmpresa} ORDER BY r.fk_unidade;`
    return database.executar(instrucaoSql);
}

// Coloque os mesmos parâmetros aqui. Vá para a var instrucaoSql
function cadastrar(nome, email, senha, cpf) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function cadastrar():", nome, email, senha, cpf);

    // Insira exatamente a query do banco aqui, lembrando da nomenclatura exata nos valores
    //  e na ordem de inserção dos dados.
    var instrucaoSql = `
        INSERT INTO funcionario (nome, email, senha, cpf) VALUES ('${nome}', '${email}', '${senha}', '${cpf}');
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function correlacionar(fk_unidade, fk_funcionario) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function cadastrar(): ", fk_unidade, fk_funcionario);
    var instrucaoSql = `INSERT INTO registro_funcionario (fk_unidade, fk_funcionario) Values
(${fk_unidade}, ${fk_funcionario})`

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function AtivarCodigo(codigo_ativacao) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function codig_ativacao(): ", codigo_ativacao);

    var instrucaoSql = `
        SELECT u.id as 'unidadeId', e.id as 'empresaId' FROM unidade u join empresa e on u.fk_empresa = e.id WHERE u.codigo_ativacao = '${codigo_ativacao}';`;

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
        SELECT cpf FROM funcionario
        WHERE cpf = '${CPFF}';
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function salvarAdm(cpf, senha, permissao){
   var instrucaoSql = `
        UPDATE funcionario AS f
        JOIN registro_funcionario AS r
            ON r.fk_funcionario = f.id
        SET 
            f.senha = '${senha}',
            r.nivel = ${permissao}
        WHERE f.cpf = '${cpf}';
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