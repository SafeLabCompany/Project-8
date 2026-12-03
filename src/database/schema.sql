CREATE DATABASE safelab;
USE safelab;

SELECT * FROM funcionario;
SELECT * FROM vw_dados_usuario WHERE email = 'carlos.lima@biovida.com' AND senha = 'senha123';
SELECT * FROM vw_refrigerador_unidade;
SELECT * FROM registro_funcionario;

UPDATE FROM registro_funcionario SET nivel

SELECT * FROM vw_refrigerador_unidade WHERE id = 1 ORDER BY id;

-- Tabela da Empresa
CREATE TABLE empresa (
id INT PRIMARY KEY AUTO_INCREMENT,
cnpj CHAR(14) NOT NULL UNIQUE,
nome VARCHAR(50) NOT NULL,
codigo_ativacao CHAR(7) NOT NULL,
statuss TINYINT NOT NULL DEFAULT 1 -- 0: desativo, 1: ativo
);

-- Tabela de Unidade
CREATE TABLE unidade (
id INT PRIMARY KEY, 
titulo varchar(60) NOT NULL,
cep CHAR(8) NOT NULL,
numero_endereco INT NOT NULL,
fk_empresa INT NOT NULL,
CONSTRAINT ConstFkUnidadeEmpresa FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

-- Tabela do Funcionário
CREATE TABLE funcionario (
id INT PRIMARY KEY AUTO_INCREMENT,
cpf CHAR(11) NOT NULL UNIQUE,
nome VARCHAR(50) NOT NULL,
email VARCHAR(60) NOT NULL,
senha VARCHAR(100) NOT NULL,
dt_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela registro de funcionario
CREATE TABLE registro_funcionario (
nivel TINYINT NOT NULL DEFAULT 0,
fk_funcionario INT,
CONSTRAINT ConstFkRegistroFuncionario FOREIGN KEY (fk_funcionario) REFERENCES funcionario(id),
fk_unidade INT,
CONSTRAINT ConstFkRegistroUnidade FOREIGN KEY (fk_unidade) REFERENCES unidade(id),
PRIMARY KEY (fk_funcionario, fk_unidade)    
);

-- Tabela Chamado feito pelo usuario
CREATE TABLE chamado (
id INT PRIMARY KEY,
descricao VARCHAR(250) NOT NULL,
fk_funcionario INT NOT NULL,
CONSTRAINT ConstFkChamadoFuncionario FOREIGN KEY (fk_funcionario) REFERENCES funcionario(id)
);

-- Tabela do refrigerador
CREATE TABLE refrigerador (
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(50) NOT NULL,
fk_unidade INT NOT NULL,
CONSTRAINT ConstFkRefrigeradorUnidade FOREIGN KEY (fk_unidade) REFERENCES unidade(id)
);

-- Tabela do Sensor - para localizarmos cada sensor
CREATE TABLE sensor (
id INT PRIMARY KEY AUTO_INCREMENT,
ip INT NOT NULL,
dt_manutencao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP(),
fk_refrigerador INT UNIQUE NOT NULL,
CONSTRAINT ConstFkSensorRefrigerador FOREIGN KEY (fk_refrigerador) REFERENCES refrigerador(id)
);

-- Tabela das temperaturas
CREATE TABLE medida_temperatura (
id INT PRIMARY KEY AUTO_INCREMENT,
temperatura DECIMAL(4, 1) NOT NULL,
dt_hora DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP(),
fk_sensor INT NOT NULL,
CONSTRAINT ConstFkMedidaSensor FOREIGN KEY (fk_sensor) REFERENCES sensor(id)
);

-- Tabale alertas capturados
CREATE TABLE alerta (
id INT PRIMARY KEY AUTO_INCREMENT,
tipo_alerta TINYINT NOT NULL, -- 1: Temperatura fora da faixa, 2: Temperatura Crítica
fk_medida INT NOT NULL,
CONSTRAINT ConstFkAlertaMedida FOREIGN KEY (fk_medida) REFERENCES medida_temperatura(id)
);

-- Tabela Historico de status do refrigerador
CREATE TABLE historico_status_refrigerador (
id INT PRIMARY KEY AUTO_INCREMENT,
dth_registro DATETIME NOT NULL,
statuss TINYINT NOT NULL,
fk_refrigerador INT NOT NULL,
CONSTRAINT ConstFkHisc_RefrigeradorSensor FOREIGN KEY (fk_refrigerador) REFERENCES refrigerador(id)
);

-- Tabela Historico de status do sensor
CREATE TABLE historico_status_sensor (
id INT PRIMARY KEY AUTO_INCREMENT,
dth_registro DATETIME NOT NULL,
statuss TINYINT NOT NULL,
fk_sensor INT NOT NULL,
CONSTRAINT ConstFkHisc_sensorSensor FOREIGN KEY (fk_sensor) REFERENCES sensor(id),
fk_historico_refrigerador INT NOT NULL,
CONSTRAINT ConstFkHist_sensorHist_refrigerador FOREIGN KEY (fk_historico_refrigerador) REFERENCES historico_status_refrigerador(id)
);

-- Views -------------------------------------------------------------------------------------------------------------------------------------

-- usuárioModel
CREATE VIEW dados_funcionario AS
SELECT DISTINCT e.id, f.id AS id_funcionario, f.nome, f.email, f.senha FROM funcionario AS f
JOIN registro_funcionario AS r
ON r.fk_funcionario = f.id
JOIN unidade AS u
ON r.fk_unidade = u.id
JOIN empresa AS e
ON u.fk_empresa = e.id;

-- usuárioModel
CREATE VIEW unidades_acesso AS
SELECT u.fk_empresa, r.* FROM empresa AS e
RIGHT JOIN unidade AS u
ON e.id = u.fk_empresa
LEFT JOIN registro_funcionario AS r
ON u.id = r.fk_unidade
LEFT JOIN funcionario AS f
ON r.fk_funcionario = f.id;

-- medidaModel
CREATE VIEW vw_ultimos_registros AS 
SELECT mt.temperatura, mt.dt_hora
FROM medida_temperatura AS mt
JOIN sensor AS s
ON mt.fk_sensor = s.id
JOIN refrigerador AS r
ON s.fk_refrigerador = r.id
JOIN unidade AS u
ON r.fk_unidade = u.id;

CREATE OR REPLACE VIEW vw_ultimos_registros AS 
SELECT mt.temperatura AS temperatura, mt.dt_hora AS momento, DATE_FORMAT(mt.dt_hora,'%H:%i:%s') as momento_grafico, u.id AS id_unidade,
       r.id AS id_refrigerador
FROM medida_temperatura AS mt
JOIN sensor AS s
ON mt.fk_sensor = s.id
JOIN refrigerador AS r
ON s.fk_refrigerador = r.id
JOIN unidade AS u
ON r.fk_unidade = u.id;

CREATE OR REPLACE VIEW vw_dados_tabela AS SELECT 
                        u.id, r.nome, 
                        mt.temperatura, 
                        DATE_FORMAT(mt.dt_hora,'%H:%i:%s') Hora,
                        CASE
                            WHEN mt.temperatura < 2 OR mt.temperatura > 8 THEN 'ALERTA'
                            ELSE 'OK'
                        END AS status
                    FROM refrigerador r
                        JOIN sensor AS s ON s.fk_refrigerador = r.id
                        JOIN medida_temperatura AS mt ON mt.fk_sensor = s.id
                        join unidade AS u ON u.id = r.fk_unidade
                    WHERE mt.dt_hora = (
                        SELECT MAX(mt2.dt_hora)
                        FROM medida_temperatura AS mt2
                        JOIN sensor AS s2
                            ON s2.id = mt2.fk_sensor
                        WHERE s2.fk_refrigerador = r.id);

CREATE OR REPLACE VIEW kpi_refrigeradores_1 AS
  SELECT r.id, r.fk_unidade, r.nome, m.temperatura,
        TIMESTAMPDIFF(MINUTE, m.dt_hora, NOW()) AS minutos_atras,
        CASE
            WHEN (SELECT x.temperatura
                  FROM medida_temperatura x
                  WHERE x.fk_sensor = m.fk_sensor
                  ORDER BY x.dt_hora DESC
                  LIMIT 1) NOT BETWEEN 2 AND 8
            THEN 'Pendente'
            ELSE 'Resolvido'
        END AS status
  FROM medida_temperatura m
  JOIN sensor s ON s.id = m.fk_sensor
  JOIN refrigerador r ON r.id = s.fk_refrigerador;

CREATE OR REPLACE VIEW vw_alerta_temperatura as
  SELECT r.fk_unidade, MIN(m.dt_hora) AS inicio,
	TIMESTAMPDIFF(MINUTE, MIN(m.dt_hora), NOW()) AS minutos
FROM medida_temperatura m
JOIN sensor s ON s.id = m.fk_sensor
JOIN refrigerador r ON r.id = s.fk_refrigerador
WHERE r.fk_unidade = 1
 AND m.temperatura NOT BETWEEN 2 AND 8
 AND m.dt_hora > (
	SELECT COALESCE(MAX(y.dt_hora), '1000-01-01')
	FROM medida_temperatura y
	WHERE y.fk_sensor = m.fk_sensor
	AND y.temperatura BETWEEN 2 AND 8);

CREATE OR REPLACE VIEW vw_alerta_temperatura AS
SELECT 
    r.fk_unidade,
    MIN(m.dt_hora) AS inicio,
    TIMESTAMPDIFF(
        MINUTE,
        MIN(m.dt_hora),
        NOW()
    ) AS minutos
FROM medida_temperatura m
JOIN sensor s 
    ON s.id = m.fk_sensor
JOIN refrigerador r 
    ON r.id = s.fk_refrigerador
WHERE m.temperatura NOT BETWEEN 2 AND 8
  AND m.dt_hora > (
      SELECT COALESCE(MAX(y.dt_hora), '1000-01-01')
      FROM medida_temperatura y
      WHERE y.fk_sensor = m.fk_sensor
        AND y.temperatura BETWEEN 2 AND 8
  )
GROUP BY r.fk_unidade;



CREATE OR REPLACE VIEW vw_ultimos_alertas AS
SELECT r.id, r.fk_unidade, r.nome, m.temperatura,
    TIMESTAMPDIFF(
        MINUTE,
        m.dt_hora,
        NOW()
    ) AS minutos_atras,

    CASE
        WHEN m.temperatura NOT BETWEEN 2 AND 8
            THEN 'Pendente'
        ELSE 'Resolvido'
    END AS status

FROM medida_temperatura m
JOIN sensor s
    ON s.id = m.fk_sensor
JOIN refrigerador r
    ON r.id = s.fk_refrigerador
WHERE m.id = (
    SELECT x.id
    FROM medida_temperatura x
    WHERE x.fk_sensor = m.fk_sensor
    ORDER BY x.dt_hora DESC, x.id DESC
    LIMIT 1
);



-- medidaModel ======================================================================================================================================================================
CREATE VIEW vw_captura_horario AS
	SELECT m.temperatura, TIME(m.dt_hora) AS Horario, m.fk_sensor, r.fk_unidade
		FROM refrigerador AS r
		    JOIN sensor AS s
			    ON s.fk_refrigerador = r.id
		    JOIN medida_temperatura AS m
			    ON m.fk_sensor = s.id;

SELECT * FROM vw_captura_horario 
    WHERE fk_sensor = ${fkSensor}
        AND fk_unidade = ${fkUnidade}
			ORDER BY Horario DESC LIMIT 7;



-- COLUNA REFRIGERADOR ESTAVA COMO REFRIGERADORES... TA CERTO ISSO?
CREATE OR REPLACE VIEW vw_refrigerador_unidade AS
SELECT
    u.id,
    u.fk_empresa,
    u.titulo,
    COUNT(r.id) AS qtd_refrigeradores
FROM unidade u
LEFT JOIN refrigerador r
    ON r.fk_unidade = u.id
GROUP BY
    u.id,
    u.fk_empresa,
    u.titulo;
    
CREATE OR REPLACE VIEW vw_refrigerador AS
SELECT
    u.id,
    u.fk_empresa,
    u.titulo,
    COUNT(r.id) AS qtd_refrigeradores
FROM unidade u
LEFT JOIN refrigerador r
    ON r.fk_unidade = u.id
GROUP BY
    u.id,
    u.fk_empresa,
    u.titulo;

CREATE OR REPLACE VIEW vw_refrigerador AS 
	SELECT r.id, r.fk_unidade FROM empresa AS e
		JOIN unidade AS u
		ON u.fk_empresa = e.id
		JOIN refrigerador AS r
		ON r.fk_unidade = u.id
		ORDER BY r.fk_unidade;

SELECT * from vw_refrigerador_unidade;

SELECT * FROM vw_refrigerador_unidade 
    WHERE fk_unidade = ${fkUnidade};



CREATE VIEW vw_temperatura_alerta AS
	SELECT MAX(m.temperatura) AS MAX, 
		MIN(m.temperatura) AS MIN, 
		COUNT(CASE WHEN m.temperatura > 8 OR m.temperatura < 2 THEN 1 END) AS fora, 
        COUNT(CASE WHEN m.temperatura <= 8 AND m.temperatura >=2 THEN 1 END) AS dentro,
        r.fk_unidade,
        m.fk_sensor
        FROM refrigerador AS r
		    JOIN sensor AS s
			    ON s.fk_refrigerador = r.id
		    JOIN medida_temperatura AS m
			    ON m.fk_sensor = s.id
                    WHERE (DAY(m.dt_hora) = DAY(NOW()) 
                    AND MONTH(m.dt_hora) = MONTH(NOW())
                    AND YEAR(m.dt_hora) = YEAR(NOW()))
					    GROUP BY r.fk_unidade, m.fk_sensor;

SELECT * FROM vw_temperatura_alerta
	WHERE fk_sensor = ${fkSensor}
        AND fk_unidade = ${fkUnidade};



CREATE VIEW vw_alertas AS
	SELECT a.tipo_alerta AS 'Alerta', 
		m.temperatura AS 'Temperatura', 
        TIME(m.dt_hora) AS 'Hora',
        DAY(m.dt_hora) AS 'Dia', 
        MONTH(m.dt_hora) AS 'Mês', 
        YEAR(m.dt_hora) AS 'Ano',
        fk_sensor,
        fk_unidade
	    FROM alerta a  
            JOIN medida_temperatura m 
	        	ON a.fk_medida = m.id 
            JOIN sensor s 
                ON m.fk_sensor = s.id
            JOIN refrigerador r
                ON s.fk_refrigerador = r.id
                    WHERE (DAY(m.dt_hora) = DAY(now()) 
                    AND MONTH(m.dt_hora) = MONTH(now()) 
                    AND  YEAR(m.dt_hora) = YEAR(now()));

SELECT * FROM vw_alertas
	WHERE fk_sensor = ${fkSensor} AND fk_unidade = ${fkUnidade};



CREATE VIEW vw_refrigerador_alerta AS
	SELECT r.nome AS 'Refrigerador',
		a.tipo_alerta AS 'Alerta',
		m.temperatura As 'Temperatura',
		TIME(m.dt_hora) AS 'Hora',
		DAY(m.dt_hora) AS 'Dia',
		MONTH(m.dt_hora) AS 'Mês',
		YEAR(m.dt_hora) AS 'Ano',
        r.fk_unidade
		FROM alerta a 
			JOIN medida_temperatura m 
				ON a.fk_medida = m.id
			JOIN sensor s 
				ON m.fk_sensor = s.id
			JOIN refrigerador r
				ON s.fk_refrigerador = r.id
					ORDER BY m.dt_hora DESC;

SELECT * FROM vw_refrigerador_alerta WHERE fk_unidade = ${fkUnidade};

-- usuarioeModel ====================================================================================================================================================================

CREATE VIEW vw_dados_usuario AS SELECT * FROM dados_funcionario d;

CREATE VIEW vw_funcionario_empresa AS SELECT * FROM unidades_acesso d;

CREATE VIEW vw_unidades AS
    SELECT r.id, r.fk_unidade 
        FROM empresa e
        JOIN unidade AS u
            ON u.fk_empresa = e.id
        JOIN refrigerador AS r
            ON r.fk_unidade = u.id;

CREATE VIEW vw_empresa_unidade AS
    SELECT u.id AS 'unidadeId', 
            e.id AS 'empresaId',
            e.codigo_ativacao
            FROM unidade u 
            JOIN empresa e 
                ON u.fk_empresa = e.id;

 
SELECT * FROM vw_empresa_unidade WHERE codigo_ativacao = '${codigo_ativacao}';