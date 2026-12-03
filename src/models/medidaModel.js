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

function buscarMedidasEmTempoReal(fkSensor, fkUnidade) {

    var instrucaoSql = `SELECT m.temperatura, TIME(m.dt_hora) as Horario FROM refrigerador AS r
                        JOIN sensor AS s
                        ON s.fk_refrigerador = r.id
                        JOIN medida_temperatura AS m
                            ON m.fk_sensor = s.id
                        WHERE m.fk_sensor = ${fkSensor} AND r.fk_unidade = ${fkUnidade} ORDER BY dt_hora desc LIMIT 7;`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarRefrigerador(fkUnidade){
    var instrucaoSql = `select id from refrigeradores where fk_unidade = ${fkUnidade};`;

    
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarPermanencia(fkSensor,fkUnidade){
   var instrucaoSql =  `SELECT  max(m.temperatura) as Max, min(m.temperatura) as Min ,
   count(case when m.temperatura > 8 OR m.temperatura < 2 then 1 end) AS fora, count(case when m.temperatura <= 8 AND m.temperatura >= 2 then 1 end) AS dentro 
FROM refrigerador AS r
    JOIN sensor AS s
        ON s.fk_refrigerador = r.id
    JOIN medida_temperatura AS m
        ON m.fk_sensor = s.id
WHERE m.fk_sensor = ${fkSensor} AND r.fk_unidade = ${fkUnidade} AND (day(m.dt_hora) = day(now()) and month(m.dt_hora) = month(now()) and  year(m.dt_hora) = year(now()))  ;`;

   
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarAlertas(fkSensor,fkUnidade){
   var instrucaoSql =`select a.tipo_alerta as 'Alerta', m.temperatura as 'Temperatura', time(m.dt_hora) as 'Hora', day(m.dt_hora) as 'Dia', month(m.dt_hora) as 'Mês', Year(m.dt_hora) as 'Ano' 	
	from alerta a  
    join medida_temperatura m 
		on a.fk_medida = m.id 
        join sensor s 
        on m.fk_sensor = s.id
        join refrigerador r
        on s.fk_refrigerador = r.id
          WHERE m.fk_sensor = ${fkSensor} AND r.fk_unidade = ${fkUnidade} AND (day(m.dt_hora) = day(now()) and month(m.dt_hora) = month(now()) and  year(m.dt_hora) = year(now())) ;`;
         
          console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarAlertasUnidades(fkUnidade){
     var instrucaoSql = `SELECT r.nome AS Refrigerador,
                              a.tipo_alerta AS Alerta,
                              m.temperatura AS Temperatura,
                              TIME(m.dt_hora) AS Hora,
                              DAY(m.dt_hora) AS Dia,
                              MONTH(m.dt_hora) AS 'Mês',
                              YEAR(m.dt_hora) AS Ano
                       FROM alerta AS a
                       JOIN medida_temperatura AS m ON a.fk_medida = m.id
                       JOIN sensor AS s ON m.fk_sensor = s.id
                       JOIN refrigerador AS r ON s.fk_refrigerador = r.id
                       WHERE r.fk_unidade = ${fkUnidade}
                       ORDER BY m.dt_hora DESC;`;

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

module.exports = {
    buscarMedidasEmTempoReal,
    buscarRefrigerador,
    buscarPermanencia,
    buscarAlertas,
    buscarAlertasUnidades,
    buscarTemperatura,
    buscarUltimasMedidas,
    buscarUltimosAlertas
}
