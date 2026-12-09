DROP DATABASE IF EXISTS safelab;
CREATE DATABASE safelab;
USE safelab;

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
-- CREATE VIEW vw_ultimos_registros AS 
-- SELECT mt.temperatura, mt.dt_hora
-- FROM medida_temperatura AS mt
-- JOIN sensor AS s
-- ON mt.fk_sensor = s.id
-- JOIN refrigerador AS r
-- ON s.fk_refrigerador = r.id
-- JOIN unidade AS u
-- ON r.fk_unidade = u.id;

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

CREATE OR REPLACE VIEW vw_dados_tabela AS 
SELECT 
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

-- CREATE OR REPLACE VIEW vw_alerta_temperatura as
--   SELECT r.fk_unidade, MIN(m.dt_hora) AS inicio,
-- 	TIMESTAMPDIFF(MINUTE, MIN(m.dt_hora), NOW()) AS minutos
-- FROM medida_temperatura m
-- JOIN sensor s ON s.id = m.fk_sensor
-- JOIN refrigerador r ON r.id = s.fk_refrigerador
-- WHERE r.fk_unidade = 1
--  AND m.temperatura NOT BETWEEN 2 AND 8
--  AND m.dt_hora > (
-- 	SELECT COALESCE(MAX(y.dt_hora), '1000-01-01')
-- 	FROM medida_temperatura y
-- 	WHERE y.fk_sensor = m.fk_sensor
-- 	AND y.temperatura BETWEEN 2 AND 8);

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
SELECT
    a.id AS id_alerta,
    r.fk_unidade,
    r.nome,
    m.temperatura,
    m.dt_hora
FROM alerta a
JOIN medida_temperatura m
    ON m.id = a.fk_medida
JOIN sensor s
    ON s.id = m.fk_sensor
JOIN refrigerador r
    ON r.id = s.fk_refrigerador;

-- medidaModel ======================================================================================================================================================================
-- CREATE VIEW vw_captura_horario AS
-- 	SELECT m.temperatura, TIME(m.dt_hora) AS Horario, m.fk_sensor, r.fk_unidade
-- 		FROM refrigerador AS r
-- 		    JOIN sensor AS s
-- 			    ON s.fk_refrigerador = r.id
-- 		    JOIN medida_temperatura AS m
-- 			    ON m.fk_sensor = s.id;

CREATE OR REPLACE VIEW refrigerador_unidade AS
SELECT
    r.id,
    u.id as fk_unidade,
    u.fk_empresa,
    u.titulo,
    rf.fk_funcionario,
    rf.nivel
FROM unidade u
LEFT JOIN refrigerador r
    ON r.fk_unidade = u.id
LEFT JOIN registro_funcionario rf
	ON rf.fk_unidade = u.id;
    
-- CREATE OR REPLACE VIEW vw_refrigerador AS
-- SELECT
--     u.id,
--     u.fk_empresa,
--     u.titulo,
--     COUNT(r.id) AS qtd_refrigeradores
-- FROM unidade u
-- LEFT JOIN refrigerador r
--     ON r.fk_unidade = u.id
-- GROUP BY
--     u.id,
--     u.fk_empresa,
--     u.titulo;

CREATE OR REPLACE VIEW vw_refrigerador AS 
	SELECT r.id, r.fk_unidade FROM empresa AS e
		JOIN unidade AS u
		ON u.fk_empresa = e.id
		JOIN refrigerador AS r
		ON r.fk_unidade = u.id
		ORDER BY r.fk_unidade;
        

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
                
CREATE OR REPLACE VIEW vw_captura_horario AS
    SELECT
        m.temperatura,
        DATE_FORMAT(m.dt_hora, '%d/%m %H:%i:%s') AS Horario,
        m.fk_sensor,
        r.fk_unidade
    FROM refrigerador AS r
        JOIN sensor AS s
            ON s.fk_refrigerador = r.id
        JOIN medida_temperatura AS m
            ON m.fk_sensor = s.id
    WHERE m.dt_hora >= NOW() - INTERVAL 24 HOUR;
                
SELECT id, nome, temperatura, minutos_atras, status
    FROM kpi_refrigeradores_1
  WHERE 
    fk_unidade = 1
    AND (temperatura < 2 OR temperatura > 8)
  ORDER BY status = ("Pendente") DESC, 
  minutos_atras DESC LIMIT 1;
  
SELECT
      SUM(status = 'ALERTA') AS em_risco,	
      SUM(status = 'OK' AND (temperatura < 3 OR temperatura > 7)) AS em_atencao,
      SUM(status = 'OK' AND temperatura BETWEEN 3 AND 7) AS ideais
  FROM vw_dados_tabela WHERE id = 1;


CREATE OR REPLACE VIEW vw_ultimo_critico AS
    SELECT
    a.id,
    r.nome,
    mt.dt_hora,
    s.id AS id_sensor,
    r.fk_unidade AS id_unidade,
    timestampdiff(minute, mt.dt_hora, now()) AS minutos_atras
    FROM alerta a
    JOIN medida_temperatura mt ON a.fk_medida = mt.id
    JOIN sensor s ON mt.fk_sensor = s.id
    JOIN refrigerador r ON s.fk_refrigerador = r.id;


INSERT INTO empresa (cnpj, nome, codigo_ativacao, statuss) VALUES 
('12345678000199', 'BioTech Laboratórios', 'BIO2026', 1),
('98765432000188', 'FarmaVida Diagnósticos', 'FAR8899', 1),
('45678912000177', 'LabCenter Análises', 'LAB1020', 0);

INSERT INTO unidade (id, titulo, cep, numero_endereco, fk_empresa) VALUES 
(1, 'Matriz - Vila Mariana', '04101300', 1250, 1),
(2, 'Filial - Pinheiros', '05422010', 480, 1),
(3, 'Unidade Central - Moema', '04077020', 910, 2);

INSERT INTO funcionario (cpf, nome, email, senha) VALUES 
('11122233344', 'Ana Clara Silva', 'ana.silva@biotech.com.br', 'hash_senha_123'),
('55566677788', 'Carlos Eduardo Souza', 'carlos.souza@biotech.com.br', 'hash_senha_456'),
('99988877766', 'Mariana Costa', 'mariana.costa@farmavida.com.br', 'hash_senha_789');

INSERT INTO registro_funcionario (nivel, fk_funcionario, fk_unidade) VALUES 
(2, 1, 1),
(3, 1, 2),
(0, 2, 1),
(2, 3, 3);

INSERT INTO refrigerador (nome, fk_unidade) VALUES 
('Câmara Fria Vacinas 01', 1),
('Refrigerador Reagentes A', 1),
('Freezer Amostras Biológicas', 2),
('Geladeira Insulina 01', 3);

INSERT INTO sensor (ip, dt_manutencao, fk_refrigerador) VALUES 
(192168010, '2026-08-15 10:00:00', 1),
(192168011, '2026-09-01 14:30:00', 2),
(192168012, '2026-10-10 09:15:00', 3),
(192168013, '2026-11-05 16:00:00', 4);

INSERT INTO medida_temperatura (temperatura, dt_hora, fk_sensor) VALUES 
(4.2, '2026-11-18 08:00:00', 1),
(8.9, '2026-11-18 08:15:00', 1),
(14.5, '2026-11-18 08:30:00', 1),
(3.8, '2026-11-18 08:00:00', 2),
(-18.5, '2026-11-18 08:00:00', 3),
(9.5, '2026-11-18 08:10:00', 4);

INSERT INTO alerta (tipo_alerta, fk_medida) VALUES 
(1, 2),
(2, 3),
(1, 6);

INSERT INTO historico_status_refrigerador (dth_registro, statuss, fk_refrigerador) VALUES 
('2026-11-18 08:00:00', 1, 1),
('2026-11-18 08:30:00', 0, 1),
('2026-11-18 08:00:00', 1, 2),
('2026-11-18 08:00:00', 1, 3);

INSERT INTO historico_status_sensor (dth_registro, statuss, fk_sensor, fk_historico_refrigerador) VALUES 
('2026-11-18 08:00:00', 1, 1, 1),
('2026-11-18 08:30:00', 1, 1, 2),
('2026-11-18 08:00:00', 1, 2, 3),
('2026-11-18 08:00:00', 1, 3, 4);

insert into medida_temperatura (temperatura,dt_hora,fk_sensor) values
(4.3,'2026-11-18 08:31:00',1),
(4.1,'2026-11-18 08:32:00',1),
(4.9,'2026-11-18 08:33:00',1),
(4.6,'2026-11-18 08:34:00',1),
(4.8,'2026-11-18 08:35:00',1),
(2.6,'2026-11-18 08:36:00',1),
(6.7,'2026-11-18 08:37:00',1),
(5.3,'2026-11-18 08:38:00',1);

INSERT INTO medida_temperatura (temperatura, dt_hora, fk_sensor) VALUES 
(10.2, '2026-11-23 15:00:00', 1), 
(8.9, '2026-11-23 16:15:00', 1),  
(2.6, '2026-11-23 17:30:00', 1);