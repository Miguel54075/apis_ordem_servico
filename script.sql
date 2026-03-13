CREATE TABLE USUARIOS(
  id_usuario SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(225) NOT NULL,
  senha VARCHAR(225) NOT NULL
);

CREATE TABLE DEPARTAMENTOS(
  id_departamentos SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  descricao VARCHAR(255)
);

CREATE TABLE ORDEM_SERVICOS(
  id_ordem SERIAL PRIMARY KEY,
  numero_ordem INT UNIQUE,
  titulo VARCHAR(100) NOT NULL,
  descricao VARCHAR(225) NOT NULL,
  prioridade VARCHAR(100) NOT NULL,
  status VARCHAR(100) NOT NULL,
  data DATE NOT NULL,
  id_usuario INT NOT NULL REFERENCES USUARIOS(id_usuario),
  id_departamentos INT NOT NULL REFERENCES DEPARTAMENTOS(id_departamentos)
);

INSERT INTO USUARIOS(nome, email, senha) VALUES('Ana Silva', 'ana.silva@email.com', 'senha123');

INSERT INTO USUARIOS(nome, email, senha) VALUES('Miguel Mendes', 'miguel.mendes@email.com', 'senha321');

INSERT INTO USUARIOS(nome, email, senha) VALUES('Nicolas Henrique', 'nicolas.henrique@email.com', 'senha456');

INSERT INTO DEPARTAMENTOS(nome, descricao)
VALUES('TI', 'Tecnologia e Informação'),
('Manutenção', 'Setor de manutenção geral')

INSERT INTO ORDEM_SERVICOS(numero_ordem, titulo, descricao, prioridade, status, data, id_usuario, id_departamentos) VALUES(1001, 'Trocar cabo de rede', 'Ponto de rede da sala 203 está sem conexão', 'media', 'aberta', '2026-02-26', 1, 1),
(1002, 'Consertar ar-condicionado', 'Unidade ao laboratório parou de gelar', 'alta', 'em_andamento', '2026-02-26', 2, 2);