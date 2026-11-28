PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  senha TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS categorias (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS formas_pagamento (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS produtos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  descricao TEXT NOT NULL,
  preco INTEGER NOT NULL,
  categoria TEXT NOT NULL REFERENCES categorias(id),
  estoque INTEGER NOT NULL,
  imagem TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS itens_carrinho (
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
  produto_id INTEGER NOT NULL REFERENCES produtos(id),
  quantidade INTEGER NOT NULL,
  PRIMARY KEY (usuario_id, produto_id)
);

CREATE TABLE IF NOT EXISTS compras (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
  quantidade_total INTEGER NOT NULL,
  total INTEGER NOT NULL,
  forma_pagamento TEXT NOT NULL,
  status TEXT NOT NULL,
  criada_em TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS itens_compra (
  compra_id INTEGER NOT NULL REFERENCES compras(id),
  produto_id INTEGER NOT NULL,
  nome TEXT NOT NULL,
  preco INTEGER NOT NULL,
  imagem TEXT NOT NULL,
  quantidade INTEGER NOT NULL
);

INSERT OR IGNORE INTO categorias (id, nome) VALUES
  ('eletronicos', 'Eletrônicos'),
  ('roupas', 'Roupas'),
  ('casa', 'Casa'),
  ('livros', 'Livros');

INSERT OR IGNORE INTO formas_pagamento (id, nome) VALUES
  ('pix', 'Pix'),
  ('cartao', 'Cartão de crédito'),
  ('boleto', 'Boleto');

INSERT OR IGNORE INTO produtos (id, nome, descricao, preco, categoria, estoque, imagem) VALUES
  (1, 'Fone de ouvido Bluetooth', 'Fone sem fio com cancelamento de ruído e bateria para 20 horas.', 19990, 'eletronicos', 15, 'https://loja-api-wheat.vercel.app/imagens/1.jpg'),
  (2, 'Smartwatch Fit', 'Relógio inteligente com monitor de batimentos e notificações do celular.', 34990, 'eletronicos', 10, 'https://loja-api-wheat.vercel.app/imagens/2.jpg'),
  (3, 'Caixa de som portátil', 'Caixa de som Bluetooth à prova d''água com 12 horas de bateria.', 15990, 'eletronicos', 20, 'https://loja-api-wheat.vercel.app/imagens/3.jpg'),
  (4, 'Mouse sem fio', 'Mouse silencioso com receptor USB e pilha inclusa.', 7990, 'eletronicos', 30, 'https://loja-api-wheat.vercel.app/imagens/4.jpg'),
  (5, 'Camiseta básica', 'Camiseta 100% algodão, disponível em várias cores.', 4990, 'roupas', 40, 'https://loja-api-wheat.vercel.app/imagens/5.jpg'),
  (6, 'Moletom com capuz', 'Moletom flanelado com bolso canguru, ótimo para o frio.', 12990, 'roupas', 18, 'https://loja-api-wheat.vercel.app/imagens/6.jpg'),
  (7, 'Calça jeans', 'Calça jeans com elastano, modelagem reta.', 14990, 'roupas', 22, 'https://loja-api-wheat.vercel.app/imagens/7.jpg'),
  (8, 'Tênis casual', 'Tênis leve e confortável para usar no dia a dia.', 22990, 'roupas', 12, 'https://loja-api-wheat.vercel.app/imagens/8.jpg'),
  (9, 'Jogo de panelas', 'Conjunto com 5 panelas antiaderentes.', 29990, 'casa', 8, 'https://loja-api-wheat.vercel.app/imagens/9.jpg'),
  (10, 'Luminária de mesa', 'Luminária LED com três níveis de brilho.', 8990, 'casa', 25, 'https://loja-api-wheat.vercel.app/imagens/10.jpg'),
  (11, 'Kit de toalhas', 'Kit com 4 toalhas de banho macias.', 9990, 'casa', 16, 'https://loja-api-wheat.vercel.app/imagens/11.jpg'),
  (12, 'Garrafa térmica', 'Garrafa térmica de 1 litro que mantém a temperatura por 12 horas.', 6990, 'casa', 35, 'https://loja-api-wheat.vercel.app/imagens/12.jpg'),
  (13, 'Livro de React Native', 'Guia prático para criar aplicativos móveis com React Native.', 8990, 'livros', 5, 'https://loja-api-wheat.vercel.app/imagens/13.jpg'),
  (14, 'Livro de JavaScript Moderno', 'Do básico ao avançado em JavaScript, com muitos exemplos.', 7990, 'livros', 10, 'https://loja-api-wheat.vercel.app/imagens/14.jpg'),
  (15, 'Livro de Node.js', 'Aprenda a criar APIs com Node.js e Express.', 8490, 'livros', 7, 'https://loja-api-wheat.vercel.app/imagens/15.jpg'),
  (16, 'Livro de Banco de Dados', 'Modelagem e SQL explicados de um jeito simples.', 6990, 'livros', 9, 'https://loja-api-wheat.vercel.app/imagens/16.jpg');
