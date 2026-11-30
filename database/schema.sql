-- =============================================================================
-- Velforce Empire — modelo do banco de dados (MySQL 8 / MariaDB)
-- -----------------------------------------------------------------------------
-- O site roda sem servidor: o arquivo js/db.js reproduz este mesmo modelo dentro
-- do navegador (localStorage, chave "vf_db"), com id autoincremento, campos
-- obrigatórios, campos únicos, chaves estrangeiras e transações.
-- Este arquivo mostra como as mesmas tabelas ficariam em um banco SQL de verdade.
-- =============================================================================

CREATE DATABASE IF NOT EXISTS velforce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE velforce;

-- Produtos do catálogo (no site estão em js/global.js → PRODUCTS)
CREATE TABLE produtos (
  id            VARCHAR(10)   PRIMARY KEY,               -- ex.: 't1', 'r1'
  categoria     ENUM('tenis','bolas','acessorios','camisetas') NOT NULL,
  subcategoria  VARCHAR(20)   NULL,                      -- times, regatas, treino, basicas, estampadas, blusas
  nome          VARCHAR(120)  NOT NULL,
  preco         DECIMAL(10,2) NOT NULL CHECK (preco > 0),
  desconto_pct  TINYINT       NOT NULL DEFAULT 0,        -- % exibido como "de/por"
  lancamento    BOOLEAN       NOT NULL DEFAULT FALSE,
  foto          VARCHAR(60)   NULL,                      -- prefixo em img/autorais/
  tags          VARCHAR(255)  NULL                       -- palavras extras para a busca
);

CREATE TABLE clientes (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  nome       VARCHAR(120) NOT NULL,
  email      VARCHAR(160) NOT NULL UNIQUE,
  telefone   VARCHAR(20)  NULL,
  cpf        CHAR(11)     NULL,
  criado_em  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pedidos (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  codigo      CHAR(9)       NOT NULL UNIQUE,             -- ex.: VF-000001
  cliente_id  INT           NOT NULL,
  status      ENUM('aguardando_pagamento','pago','separacao','enviado','transito','saiu','entregue','cancelado') NOT NULL,
  subtotal    DECIMAL(10,2) NOT NULL,
  desconto    DECIMAL(10,2) NOT NULL DEFAULT 0,
  cupom       VARCHAR(20)   NULL,
  frete       DECIMAL(10,2) NOT NULL DEFAULT 0,          -- 0 = frete grátis (subtotal >= R$ 299 na entrega normal)
  total       DECIMAL(10,2) NOT NULL,
  criado_em   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE TABLE itens_pedido (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id       INT           NOT NULL,
  produto_id      VARCHAR(10)   NOT NULL,
  nome            VARCHAR(120)  NOT NULL,                -- nome no momento da compra
  tamanho         VARCHAR(4)    NULL,
  quantidade      INT           NOT NULL CHECK (quantidade > 0),
  preco_unitario  DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (pedido_id)  REFERENCES pedidos(id) ON DELETE CASCADE,
  FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

-- Métodos de pagamento: Pix, cartão de crédito (1x a 5x sem juros) e boleto.
-- O número completo e o CVV do cartão NUNCA são gravados — só bandeira e 4 últimos dígitos.
CREATE TABLE pagamentos (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id       INT           NOT NULL,
  metodo          ENUM('pix','cartao','boleto') NOT NULL,
  status          ENUM('pendente','aprovado','cancelado') NOT NULL,
  valor           DECIMAL(10,2) NOT NULL,
  parcelas        TINYINT       NOT NULL DEFAULT 1 CHECK (parcelas BETWEEN 1 AND 5),
  valor_parcela   DECIMAL(10,2) NOT NULL,
  bandeira        VARCHAR(20)   NULL,
  final_cartao    CHAR(4)       NULL,
  titular         VARCHAR(120)  NULL,
  pix_copia_cola  TEXT          NULL,
  expira_em       DATETIME      NULL,                    -- validade do Pix (30 min)
  boleto_linha    VARCHAR(60)   NULL,
  vencimento      DATE          NULL,                    -- boleto: 3 dias úteis
  aprovado_em     DATETIME      NULL,
  criado_em       DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE
);

CREATE TABLE entregas (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id        INT           NOT NULL UNIQUE,
  cep              CHAR(8)       NOT NULL,
  logradouro       VARCHAR(160)  NOT NULL,
  numero           VARCHAR(10)   NOT NULL,
  complemento      VARCHAR(60)   NULL,
  bairro           VARCHAR(80)   NOT NULL,
  cidade           VARCHAR(80)   NOT NULL,
  uf               CHAR(2)       NOT NULL,
  modalidade       ENUM('normal','expressa') NOT NULL,
  valor            DECIMAL(10,2) NOT NULL,
  prazo_dias       TINYINT       NOT NULL,               -- dias úteis
  previsao         DATE          NOT NULL,
  codigo_rastreio  CHAR(13)      NOT NULL,               -- ex.: VF123456789BR
  status           VARCHAR(20)   NOT NULL,
  entregue_em      DATETIME      NULL,
  criado_em        DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE
);

-- Histórico do rastreio (no site fica no campo "eventos" de cada entrega)
CREATE TABLE eventos_entrega (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  entrega_id  INT          NOT NULL,
  etapa       ENUM('confirmado','pago','separacao','enviado','transito','saiu','entregue') NOT NULL,
  local       VARCHAR(120) NOT NULL,
  data        DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (entrega_id) REFERENCES entregas(id) ON DELETE CASCADE
);

-- Troca grátis em até 30 dias após a entrega
CREATE TABLE trocas (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  codigo           CHAR(8)      NOT NULL UNIQUE,         -- ex.: TR-00001
  pedido_id        INT          NOT NULL,
  motivo           VARCHAR(60)  NOT NULL,
  tipo             ENUM('tamanho','vale','reembolso') NOT NULL,
  novo_tamanho     VARCHAR(4)   NULL,
  observacao       TEXT         NULL,
  status           ENUM('aprovada','recebida','concluida','cancelada') NOT NULL,
  frete_reverso    DECIMAL(10,2) NOT NULL DEFAULT 0,     -- grátis
  codigo_postagem  CHAR(13)     NOT NULL,                -- logística reversa, ex.: LR123456789BR
  postar_ate       DATE         NOT NULL,
  criado_em        DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pedido_id) REFERENCES pedidos(id)
);

CREATE TABLE itens_troca (
  troca_id  INT NOT NULL,
  item_id   INT NOT NULL,
  PRIMARY KEY (troca_id, item_id),
  FOREIGN KEY (troca_id) REFERENCES trocas(id) ON DELETE CASCADE,
  FOREIGN KEY (item_id)  REFERENCES itens_pedido(id)
);

-- =============================================================================
-- Exemplo: o que o checkout faz ao confirmar uma compra (tudo ou nada)
-- =============================================================================
START TRANSACTION;
  INSERT INTO clientes (nome, email, telefone, cpf)
    VALUES ('Cliente Exemplo', 'cliente@exemplo.com', '11999990000', '12345678909')
    ON DUPLICATE KEY UPDATE nome = VALUES(nome), id = LAST_INSERT_ID(id);
  SET @cliente = LAST_INSERT_ID();

  INSERT INTO pedidos (codigo, cliente_id, status, subtotal, desconto, frete, total)
    VALUES ('VF-000001', @cliente, 'pago', 249.90, 0, 0, 249.90);
  SET @pedido = LAST_INSERT_ID();

  INSERT INTO itens_pedido (pedido_id, produto_id, nome, tamanho, quantidade, preco_unitario)
    VALUES (@pedido, 'r1', 'Camisa Chelsea III preta', 'M', 1, 249.90);

  INSERT INTO pagamentos (pedido_id, metodo, status, valor, parcelas, valor_parcela, bandeira, final_cartao, aprovado_em)
    VALUES (@pedido, 'cartao', 'aprovado', 249.90, 5, 49.98, 'Visa', '1111', NOW());

  INSERT INTO entregas (pedido_id, cep, logradouro, numero, bairro, cidade, uf, modalidade, valor, prazo_dias, previsao, codigo_rastreio, status)
    VALUES (@pedido, '01310100', 'Avenida Paulista', '1000', 'Bela Vista', 'São Paulo', 'SP', 'normal', 12.90, 4, CURDATE() + INTERVAL 6 DAY, 'VF123456789BR', 'pago');
COMMIT;

-- =============================================================================
-- Consultas úteis
-- =============================================================================
-- Pedidos de um cliente, com forma de pagamento e status da entrega
SELECT p.codigo, p.criado_em, p.total, pg.metodo, pg.parcelas, pg.status AS pagamento, e.status AS entrega, e.previsao
  FROM pedidos p
  JOIN clientes c    ON c.id = p.cliente_id
  JOIN pagamentos pg ON pg.pedido_id = p.id
  JOIN entregas e    ON e.pedido_id = p.id
 WHERE c.email = 'cliente@exemplo.com'
 ORDER BY p.criado_em DESC;

-- Faturamento por método de pagamento (só pagamentos aprovados)
SELECT metodo, COUNT(*) AS pedidos, SUM(valor) AS total
  FROM pagamentos WHERE status = 'aprovado' GROUP BY metodo;

-- Pedidos que ainda podem pedir troca grátis (entregues há no máximo 30 dias)
SELECT p.codigo, e.entregue_em, 30 - DATEDIFF(NOW(), e.entregue_em) AS dias_restantes
  FROM pedidos p JOIN entregas e ON e.pedido_id = p.id
 WHERE p.status = 'entregue' AND DATEDIFF(NOW(), e.entregue_em) <= 30;

-- Produtos mais vendidos
SELECT i.produto_id, i.nome, SUM(i.quantidade) AS unidades
  FROM itens_pedido i JOIN pedidos p ON p.id = i.pedido_id
 WHERE p.status <> 'cancelado'
 GROUP BY i.produto_id, i.nome ORDER BY unidades DESC LIMIT 10;
