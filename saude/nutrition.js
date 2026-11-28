const NUTRITION = {
  "source": "Renato Prudential .pdf",
  "meals": [
    {
      "name": "Café da manhã",
      "page": 3,
      "options": [
        [
          "Pão de forma integral — 50 g (2 fatias), ou 1 unidade de pão francês.",
          "Frango desfiado — 100 g (a medida caseira consta como “2 unidades” no PDF; confirmar).",
          "Café com adoçante — 100 ml (1 xícara pequena).",
          "Leite semidesnatado — 100 ml (o PDF indica “1 copo”).",
          "Maçã — 130 g (1 unidade)."
        ],
        [
          "Tapioca — 50 g (2 colheres de sopa).",
          "Ovos — 100 g (2 unidades).",
          "Requeijão light ou creme de ricota — 45 g (1½ colher de sopa).",
          "Chá com adoçante — 200 ml (1 xícara).",
          "Mamão — 130 g (½ unidade)."
        ],
        [
          "Pão de centeio — 60 g (2 fatias; tabela da página 6).",
          "Frango desfiado — 100 g (mantido do café original da página 3).",
          "Café com adoçante — 100 ml.",
          "Leite semidesnatado — 100 ml.",
          "Pera — 133 g (1 unidade; tabela da página 10)."
        ]
      ],
      "optionNames": [
        "Pão, frango e maçã",
        "Tapioca, ovos e mamão",
        "Pão de centeio, frango e pera"
      ],
      "optionKinds": [
        "Original do PDF",
        "Original do PDF",
        "Combinação das tabelas"
      ],
      "optionSources": [
        "Cardápio original, página 3",
        "Cardápio original, página 3",
        "Cardápio + tabelas de substituição; combinação criada no aplicativo"
      ],
      "note": "As opções 1 e 2 são do plano original. A opção 3 combina alimentos das tabelas; não foi prescrita pela Teladoc nem tem equivalência nutricional completa verificada. Validar com seu nutricionista."
    },
    {
      "name": "Lanche da manhã",
      "page": 4,
      "general": false,
      "options": [
        [
          "Maçã — 130 g (1 unidade; tabela de frutas, página 10)."
        ],
        [
          "Iogurte desnatado natural — 160 g (peso da tabela de leite e derivados, página 11)."
        ],
        [
          "Amêndoas — 10 g (peso da tabela de oleaginosas, página 13)."
        ]
      ],
      "optionNames": [
        "Maçã",
        "Iogurte natural",
        "Amêndoas"
      ],
      "optionKinds": [
        "Sugestão · porção da tabela",
        "Sugestão · porção da tabela",
        "Sugestão · porção da tabela"
      ],
      "suggestionOnly": true,
      "optionSources": [
        "Orientação geral da página 4 + frutas da página 10",
        "Orientação geral da página 4 + leite e derivados da página 11",
        "Orientação geral da página 4 + oleaginosas da página 13"
      ],
      "note": "O PDF não prescreve porções para o lanche da manhã. Estas são três sugestões usando porções das tabelas, com valores energéticos diferentes. Validar com seu nutricionista."
    },
    {
      "name": "Almoço",
      "page": 3,
      "options": [
        [
          "Arroz branco — 100 g (4 colheres de sopa).",
          "Feijão carioca — 100 g (1 concha).",
          "Legumes de sua preferência — 100 g (3 colheres de sopa).",
          "Carne ou frango — 150 g (o PDF indica “3 unidades”).",
          "Verduras cruas à vontade + azeite — 7,6 ml (o PDF indica “1 colher de sopa”)."
        ],
        [
          "Arroz integral ou 7 grãos — 100 g (4 colheres de sopa).",
          "Feijão carioca — 100 g (1 concha).",
          "Legumes de sua preferência — 100 g (3 colheres de sopa).",
          "Peixe grelhado ou assado — 150 g (o PDF indica “3 unidades”).",
          "Verduras cruas à vontade + azeite — 7,6 ml (o PDF indica “1 colher de sopa”)."
        ],
        [
          "Batata-doce cozida — 150 g (1½ colher de servir; tabela da página 5).",
          "Feijão carioca — 100 g (1 concha; cardápio da página 3).",
          "Frango — 150 g (quantidade do almoço original).",
          "Legumes de sua preferência — 100 g (3 colheres de sopa).",
          "Verduras cruas à vontade + azeite — 7,6 ml (volume do almoço original)."
        ]
      ],
      "optionNames": [
        "Arroz, feijão e carne",
        "Arroz integral e peixe",
        "Batata-doce, feijão e frango"
      ],
      "optionKinds": [
        "Original do PDF",
        "Original do PDF",
        "Combinação das tabelas"
      ],
      "optionSources": [
        "Cardápio original, página 3",
        "Cardápio original, página 3",
        "Cardápio + tabelas de substituição; combinação criada no aplicativo"
      ],
      "note": "As opções 1 e 2 são do plano original. A opção 3 combina alimentos das tabelas; não foi prescrita pela Teladoc nem tem equivalência nutricional completa verificada. Validar com seu nutricionista."
    },
    {
      "name": "Lanche da tarde",
      "page": 3,
      "options": [
        [
          "Iogurte zero — 160 g (1 unidade) OU 1 scoop de whey. A linha do PDF agrupa as alternativas; não informa o peso do scoop separadamente.",
          "Melão — 200 g (3 fatias).",
          "Chia — 10 g (1 colher de sopa)."
        ],
        [
          "Abacaxi — 200 g (3 fatias).",
          "Farelo de aveia — 20 g (1½ colher de sopa).",
          "Iogurte zero — 160 g (1 unidade) OU 1 scoop de whey. A linha do PDF agrupa as alternativas; não informa o peso do scoop separadamente."
        ],
        [
          "Iogurte zero — 160 g (1 unidade; cardápio da página 3).",
          "Laranja-pera ou lima — 137 g (1 unidade; tabela da página 10).",
          "Chia — 10 g (1 colher de sopa; quantidade do lanche original)."
        ]
      ],
      "optionNames": [
        "Iogurte, melão e chia",
        "Abacaxi, aveia e iogurte",
        "Iogurte, laranja e chia"
      ],
      "optionKinds": [
        "Original do PDF",
        "Original do PDF",
        "Combinação das tabelas"
      ],
      "optionSources": [
        "Cardápio original, página 3",
        "Cardápio original, página 3",
        "Cardápio + tabelas de substituição; combinação criada no aplicativo"
      ],
      "note": "As opções 1 e 2 são do plano original. A opção 3 combina alimentos das tabelas; não foi prescrita pela Teladoc nem tem equivalência nutricional completa verificada. Validar com seu nutricionista."
    },
    {
      "name": "Jantar",
      "page": 3,
      "options": [
        [
          "Batata inglesa ou abóbora — 100 g (4 colheres de sopa cheias), OU 1 unidade de Rap 10. O PDF reúne essas alternativas na mesma linha; confirme a equivalência da tortilha.",
          "Carne ou frango — 130 g (5 colheres de sopa).",
          "Legumes cozidos de sua preferência — 80 g (3 colheres de sopa).",
          "Verduras cruas à vontade + azeite — 4 ml (o PDF indica “½ colher de sopa”).",
          "Uva Itália — 50 g (5 unidades)."
        ],
        [
          "Omelete — 150 g (3 ovos inteiros).",
          "Queijo — 50 g (2 fatias).",
          "Legumes cozidos de sua preferência — 80 g (3 colheres de sopa).",
          "Verduras cruas à vontade + azeite — 7,6 ml (o PDF indica “1 colher de sopa”).",
          "Morango — 240 g (10 unidades)."
        ],
        [
          "Omelete — 150 g (3 ovos inteiros; opção 2 do jantar original).",
          "Queijo — 50 g (2 fatias; opção 2 do jantar original).",
          "Legumes cozidos — 80 g (3 colheres de sopa).",
          "Verduras cruas à vontade + azeite — 7,6 ml.",
          "Pera — 133 g (1 unidade; tabela da página 10)."
        ]
      ],
      "optionNames": [
        "Carne, legumes e uva",
        "Omelete, queijo e morango",
        "Omelete, queijo e pera"
      ],
      "optionKinds": [
        "Original do PDF",
        "Original do PDF",
        "Combinação das tabelas"
      ],
      "optionSources": [
        "Cardápio original, página 3",
        "Cardápio original, página 3",
        "Cardápio + tabelas de substituição; combinação criada no aplicativo"
      ],
      "note": "As opções 1 e 2 são do plano original. A opção 3 combina alimentos das tabelas; não foi prescrita pela Teladoc nem tem equivalência nutricional completa verificada. Validar com seu nutricionista."
    },
    {
      "name": "Ceia opcional",
      "page": 3,
      "optional": true,
      "options": [
        [
          "Chá de camomila sem adoçar — 200 ml (1 xícara)."
        ],
        [
          "Chá de cidreira sem adoçar — 200 ml (1 xícara)."
        ]
      ]
    }
  ],
  "substitutions": [
    {
      "title": "GRUPO 1 - CEREAIS, FARINHAS, TUBÉRCULOS - 150Kcal (1 PORÇÃO)",
      "rows": [
        {
          "name": "Amido de milho",
          "weight": "40g",
          "measure": "2 1/2 colheres de sopa",
          "page": 5
        },
        {
          "name": "Angu",
          "weight": "105g",
          "measure": "3 colheres de sopa",
          "page": 5
        },
        {
          "name": "Arroz Branco Cozido",
          "weight": "100g",
          "measure": "4 colheres de sopa",
          "page": 5
        },
        {
          "name": "Arroz Integral Cozido",
          "weight": "100g",
          "measure": "4 colheres de sopa",
          "page": 5
        },
        {
          "name": "Aveia em Flocos",
          "weight": "40g",
          "measure": "2 1/2 colheres de sopa",
          "page": 5
        },
        {
          "name": "Batata Cozida",
          "weight": "200g",
          "measure": "1 1/2 unidade",
          "page": 5
        },
        {
          "name": "Batata Doce Cozida",
          "weight": "150g",
          "measure": "1 1/2 colher de servir",
          "page": 5
        },
        {
          "name": "Batata Inglesa Sauteé",
          "weight": "125g",
          "measure": "2 1/2 colheres de servir",
          "page": 5
        },
        {
          "name": "Biscoito Água e sal",
          "weight": "33g",
          "measure": "6 unidades",
          "page": 5
        },
        {
          "name": "Cará Cozido",
          "weight": "126g",
          "measure": "3 1/2 colheres de sopa",
          "page": 5
        },
        {
          "name": "Centeio",
          "weight": "45g",
          "measure": "3 colheres de sopa",
          "page": 6
        },
        {
          "name": "Cereal Matinal",
          "weight": "43g",
          "measure": "1 xícara de chá",
          "page": 6
        },
        {
          "name": "Cevada",
          "weight": "40g",
          "measure": "2 1/2 colheres de sopa",
          "page": 6
        },
        {
          "name": "Farinha de Amendôa",
          "weight": "24g",
          "measure": "1 1/2 colher de sopa",
          "page": 6
        },
        {
          "name": "Farinha de Arroz",
          "weight": "42g",
          "measure": "1/2 colheres de sopa",
          "page": 6
        },
        {
          "name": "Farinha de Aveia",
          "weight": "37,5g",
          "measure": "2 1/2 colheres de sopa",
          "page": 6
        },
        {
          "name": "Farinha de Coco",
          "weight": "44g",
          "measure": "7 1/2 colheres de sopa",
          "page": 6
        },
        {
          "name": "Farinha de Grão de Bico",
          "weight": "42g",
          "measure": "4 1/2 colheres de sopa",
          "page": 6
        },
        {
          "name": "Farinha de Mandioca",
          "weight": "40g",
          "measure": "2 1/2 colheres de sopa",
          "page": 6
        },
        {
          "name": "Farinha de Milho",
          "weight": "43g",
          "measure": "3 1/2 colheres de sopa",
          "page": 6
        },
        {
          "name": "Farinha de Trigo",
          "weight": "43g",
          "measure": "3 1/2 colheres de sopa",
          "page": 6
        },
        {
          "name": "Farofa de Farinha de Mandioca",
          "weight": "37g",
          "measure": "1/2 colher de servir",
          "page": 6
        },
        {
          "name": "Inhame Cozido",
          "weight": "126g",
          "measure": "3 1/2 colheres de sopa",
          "page": 6
        },
        {
          "name": "Macarrão Cozido",
          "weight": "105g",
          "measure": "4 colheres de sopa",
          "page": 6
        },
        {
          "name": "Mandioca Cozida",
          "weight": "128g",
          "measure": "4 colheres de sopa",
          "page": 6
        },
        {
          "name": "Milho Verde Cozido",
          "weight": "100g",
          "measure": "1 unidade grande",
          "page": 6
        },
        {
          "name": "Pão de Centeio",
          "weight": "60g",
          "measure": "2 Fatias",
          "page": 6
        },
        {
          "name": "Pão de Forma Branco",
          "weight": "50g",
          "measure": "2 Fatias",
          "page": 6
        },
        {
          "name": "Pão de Forma Integral",
          "weight": "50g",
          "measure": "2 Fatias",
          "page": 6
        },
        {
          "name": "Pão Francês Branco",
          "weight": "50g",
          "measure": "1 Unidade",
          "page": 6
        },
        {
          "name": "Pão Francês Integral",
          "weight": "50g",
          "measure": "1 Unidade",
          "page": 6
        },
        {
          "name": "Pipoca com sal",
          "weight": "31,5g",
          "measure": "3 Xícaras de chá (Já estourada)",
          "page": 6
        },
        {
          "name": "Purê de Batata",
          "weight": "250g",
          "measure": "2 colheres de servir",
          "page": 6
        },
        {
          "name": "Purê de Inhame",
          "weight": "130g",
          "measure": "2 colheres de servir",
          "page": 6
        },
        {
          "name": "Quinoa Cozida",
          "weight": "203g",
          "measure": "5 colheres de sopa",
          "page": 6
        },
        {
          "name": "Tortilha Integral (RAP 10)",
          "weight": "40g",
          "measure": "1 Unidade",
          "page": 6
        }
      ]
    },
    {
      "title": "GRUPO 2 - LEGUMES E VERDURAS - 20Kcal (1 PORÇÃO)",
      "rows": [
        {
          "name": "Abóbora cozida (menina, japonesa, moranga)",
          "weight": "70g",
          "measure": "3 colheres de sopa",
          "page": 7
        },
        {
          "name": "Abobrinha cozida",
          "weight": "81g",
          "measure": "3 colheres de sopa",
          "page": 7
        },
        {
          "name": "Acelga cozida",
          "weight": "85g",
          "measure": "2 1/2 colheres de sopa",
          "page": 7
        },
        {
          "name": "Acelga crua",
          "weight": "***",
          "measure": "***",
          "page": 7
        },
        {
          "name": "Agrião",
          "weight": "***",
          "measure": "***",
          "page": 7
        },
        {
          "name": "Aipo cru",
          "weight": "80g",
          "measure": "2 unidades",
          "page": 7
        },
        {
          "name": "Alcachofra cozida",
          "weight": "35g",
          "measure": "1/2 unidade",
          "page": 7
        },
        {
          "name": "Alface lisa",
          "weight": "***",
          "measure": "***",
          "page": 7
        },
        {
          "name": "Alface americana",
          "weight": "***",
          "measure": "***",
          "page": 7
        },
        {
          "name": "Alface crespa",
          "weight": "***",
          "measure": "***",
          "page": 7
        },
        {
          "name": "Alface roxa",
          "weight": "***",
          "measure": "***",
          "page": 7
        },
        {
          "name": "Almeirão",
          "weight": "***",
          "measure": "***",
          "page": 7
        },
        {
          "name": "Berinjela cozida",
          "weight": "60g",
          "measure": "2colheres de sopa",
          "page": 7
        },
        {
          "name": "Beterraba cozida",
          "weight": "43g",
          "measure": "3 fatias",
          "page": 8
        },
        {
          "name": "Beterraba cru ralada",
          "weight": "42g",
          "measure": "2 colheres de sopa",
          "page": 8
        },
        {
          "name": "Brócolis cozidos",
          "weight": "60g",
          "measure": "4 1/2 colheres de sopa",
          "page": 8
        },
        {
          "name": "Cenoura cozida (em fatias)",
          "weight": "35g",
          "measure": "7 fatias",
          "page": 8
        },
        {
          "name": "Cenoura cozida (picada)",
          "weight": "35g",
          "measure": "1 1/2 colher de sopa",
          "page": 8
        },
        {
          "name": "Cenoura crua (picada)",
          "weight": "38g",
          "measure": "1 colher de servir",
          "page": 8
        },
        {
          "name": "Chuchu cozido",
          "weight": "57g",
          "measure": "2 1/2 colheres de sopa",
          "page": 8
        },
        {
          "name": "Couve de bruxelas",
          "weight": "40g",
          "measure": "2 1/2 unidades",
          "page": 8
        },
        {
          "name": "Couve-flor cozida",
          "weight": "80g",
          "measure": "4 ramos",
          "page": 8
        },
        {
          "name": "Couve manteiga cozida",
          "weight": "42g",
          "measure": "1 colher de servir",
          "page": 8
        },
        {
          "name": "Escarola",
          "weight": "***",
          "measure": "***",
          "page": 8
        },
        {
          "name": "Espinafre cozido",
          "weight": "67g",
          "measure": "2 1/2 colheres de sopa",
          "page": 8
        },
        {
          "name": "Jiló cozido",
          "weight": "80g",
          "measure": "2 colheres de sopa",
          "page": 8
        },
        {
          "name": "Mostarda",
          "weight": "***",
          "measure": "***",
          "page": 8
        },
        {
          "name": "Pepino japonês",
          "weight": "80g",
          "measure": "½ Unidade",
          "page": 8
        }
      ]
    },
    {
      "title": "GRUPO 5 - FRUTAS - 70 Kcal (1 PORÇÃO)",
      "rows": [
        {
          "name": "Abacate (amassado)",
          "weight": "45g",
          "measure": "1 1/2 colher de sopa",
          "page": 9
        },
        {
          "name": "Abacaxi",
          "weight": "130g",
          "measure": "1 fatia",
          "page": 9
        },
        {
          "name": "Acerola",
          "weight": "224g",
          "measure": "32 unidades",
          "page": 9
        },
        {
          "name": "Ameixa-preta fresca",
          "weight": "30g",
          "measure": "3 unidades",
          "page": 9
        },
        {
          "name": "Ameixa-preta seca",
          "weight": "40g",
          "measure": "8 unidades",
          "page": 9
        },
        {
          "name": "Ameixa-vermelha",
          "weight": "140g",
          "measure": "4 unidades",
          "page": 9
        },
        {
          "name": "Atemóia",
          "weight": "74g",
          "measure": "1/2 unidade",
          "page": 9
        },
        {
          "name": "Banana maçã",
          "weight": "80g",
          "measure": "1 unidade média",
          "page": 9
        },
        {
          "name": "Banana nanica",
          "weight": "75g",
          "measure": "1 unidade pequena",
          "page": 9
        },
        {
          "name": "Banana ouro",
          "weight": "62g",
          "measure": "1 unidade média",
          "page": 9
        },
        {
          "name": "Banana prata",
          "weight": "86g",
          "measure": "1 unidade",
          "page": 9
        },
        {
          "name": "Caju fresco",
          "weight": "147g",
          "measure": "2 1/2 unidades",
          "page": 9
        },
        {
          "name": "Caqui chocolate",
          "weight": "113g",
          "measure": "1 unidade",
          "page": 9
        },
        {
          "name": "Carambola",
          "weight": "220g",
          "measure": "2 unidades",
          "page": 9
        },
        {
          "name": "Cereja fresca",
          "weight": "96g",
          "measure": "24 unidades",
          "page": 9
        },
        {
          "name": "Coco fresco",
          "weight": "17g",
          "measure": "1 pedaço pequeno",
          "page": 10
        },
        {
          "name": "Coco seco",
          "weight": "17g",
          "measure": "1 colher de sopa",
          "page": 10
        },
        {
          "name": "Damasco Seco",
          "weight": "30g",
          "measure": "4 unidades",
          "page": 10
        },
        {
          "name": "Fruta-do-conde",
          "weight": "75g",
          "measure": "1/2 unidade",
          "page": 10
        },
        {
          "name": "Goiaba branca",
          "weight": "135g",
          "measure": "1 unidade pequena",
          "page": 10
        },
        {
          "name": "Goiaba vermelha",
          "weight": "130g",
          "measure": "1 unidade pequena",
          "page": 10
        },
        {
          "name": "Jabuticaba",
          "weight": "40g",
          "measure": "20 unidades",
          "page": 10
        },
        {
          "name": "Jaca",
          "weight": "80g",
          "measure": "7 bagos",
          "page": 10
        },
        {
          "name": "Kiwi",
          "weight": "140g",
          "measure": "2 unidades",
          "page": 10
        },
        {
          "name": "Laranja-bahia/seleta",
          "weight": "144g",
          "measure": "8 gomos",
          "page": 10
        },
        {
          "name": "Laranja-pera/lima",
          "weight": "137g",
          "measure": "1 unidade",
          "page": 10
        },
        {
          "name": "Limão taiti / cravo",
          "weight": "252g",
          "measure": "4 unidades",
          "page": 10
        },
        {
          "name": "Maçã",
          "weight": "130g",
          "measure": "1 unidade",
          "page": 10
        },
        {
          "name": "Mamão formosa",
          "weight": "160g",
          "measure": "1 fatia",
          "page": 10
        },
        {
          "name": "Mamão papaia",
          "weight": "141g",
          "measure": "1/2 unidade",
          "page": 10
        },
        {
          "name": "Manga",
          "weight": "110g",
          "measure": "5 fatias",
          "page": 10
        },
        {
          "name": "Maracujá",
          "weight": "94g",
          "measure": "1/2 xícara de chá",
          "page": 10
        },
        {
          "name": "Melancia",
          "weight": "296g",
          "measure": "2 fatias",
          "page": 10
        },
        {
          "name": "Melão",
          "weight": "230g",
          "measure": "2 fatias",
          "page": 10
        },
        {
          "name": "Melão orange",
          "weight": "300g",
          "measure": "3 fatias",
          "page": 10
        },
        {
          "name": "Morango",
          "weight": "240g",
          "measure": "10 unidades",
          "page": 10
        },
        {
          "name": "Nectarina",
          "weight": "184g",
          "measure": "2 unidades",
          "page": 10
        },
        {
          "name": "Pera",
          "weight": "133g",
          "measure": "1 unidade",
          "page": 10
        },
        {
          "name": "Pêssego",
          "weight": "226g",
          "measure": "2 unidades",
          "page": 10
        },
        {
          "name": "Suco de laranja (puro)",
          "weight": "150ml",
          "measure": "1 copo pequeno",
          "page": 10
        },
        {
          "name": "Tamarindo",
          "weight": "30g",
          "measure": "10 unidades",
          "page": 10
        },
        {
          "name": "Tangerina/mexerica",
          "weight": "148g",
          "measure": "1 unidade",
          "page": 10
        },
        {
          "name": "Uva comum",
          "weight": "99g",
          "measure": "22 uvas",
          "page": 10
        },
        {
          "name": "Uva-itália",
          "weight": "99g",
          "measure": "8 uvas",
          "page": 10
        }
      ]
    },
    {
      "title": "GRUPO 7 - LEITES, QUEIJOS E IOGURTE - 120 Kcal (1 PORÇÃO)",
      "rows": [
        {
          "name": "Coalhada",
          "weight": "78g",
          "measure": "1/2 colheres de sopa",
          "page": 11
        },
        {
          "name": "Iogurte desnatado de frutas",
          "weight": "160g",
          "measure": "1 1/2 copo de requeijão",
          "page": 11
        },
        {
          "name": "Iogurte desnatado natural",
          "weight": "160g",
          "measure": "1 1/2 copo de requeijão",
          "page": 11
        },
        {
          "name": "Iogurte integral natural",
          "weight": "160g",
          "measure": "1 1/2 copo de requeijão",
          "page": 11
        },
        {
          "name": "Leite em pó integral",
          "weight": "26g",
          "measure": "2 colheres de sopa",
          "page": 11
        },
        {
          "name": "Leite em pó desnatado",
          "weight": "34,5g",
          "measure": "3 colheres de sopa",
          "page": 11
        },
        {
          "name": "Leite tipo B 3,5% gordura - Padrão",
          "weight": "182ml",
          "measure": "1 xícara de chá",
          "page": 11
        },
        {
          "name": "Queijo tipo minas frescal",
          "weight": "40g",
          "measure": "1 fatia grande",
          "page": 11
        },
        {
          "name": "Queijo tipo minas",
          "weight": "50g",
          "measure": "1 1/2 fatia",
          "page": 11
        },
        {
          "name": "Queijo tipo mussarela",
          "weight": "45g",
          "measure": "2 fatias",
          "page": 11
        },
        {
          "name": "Queijo tipo parmesão ralado",
          "weight": "30g",
          "measure": "3 colheres de sopa",
          "page": 11
        },
        {
          "name": "Queijo prato",
          "weight": "30g",
          "measure": "2 fatias",
          "page": 11
        },
        {
          "name": "Queijo provolone",
          "weight": "35g",
          "measure": "1 fatia",
          "page": 11
        },
        {
          "name": "Requeijão cremoso",
          "weight": "45g",
          "measure": "1 1/2 colher de sopa",
          "page": 11
        },
        {
          "name": "Ricota",
          "weight": "100g",
          "measure": "2 fatias",
          "page": 11
        }
      ]
    },
    {
      "title": "GRUPO 8 – CARNES E OVOS 170 Kcal (1 PORÇÃO)",
      "rows": [
        {
          "name": "Carne bovina magra cozida",
          "weight": "100g",
          "measure": "3 Colheres de sopa cheias",
          "page": 12
        },
        {
          "name": "Carne bovina magra assada",
          "weight": "120g",
          "measure": "1 Pedaço médio",
          "page": 12
        },
        {
          "name": "Frango cozido",
          "weight": "120g",
          "measure": "1 Colher de servir rasa",
          "page": 12
        },
        {
          "name": "Filé de frango grelhado",
          "weight": "120g",
          "measure": "1 Filé médio",
          "page": 12
        },
        {
          "name": "Frango assado sem pele",
          "weight": "120g",
          "measure": "1 Pedaço médio",
          "page": 12
        },
        {
          "name": "Ovo de galinha cozido",
          "weight": "100g",
          "measure": "2 Unidades",
          "page": 12
        },
        {
          "name": "Ovo de codorna cozido",
          "weight": "50g",
          "measure": "5 Unidades",
          "page": 12
        },
        {
          "name": "Peixe cozido",
          "weight": "120g",
          "measure": "1 colher de servir",
          "page": 12
        },
        {
          "name": "Peixe grelhado",
          "weight": "130g",
          "measure": "1 filé médio",
          "page": 12
        },
        {
          "name": "Atum ou Sardinha Enlatado",
          "weight": "100g",
          "measure": "1 lata",
          "page": 12
        }
      ]
    },
    {
      "title": "GRUPO 9 - LEGUMINOSAS E FEIJÕES - 55Kcal (1 PORÇÃO)",
      "rows": [
        {
          "name": "Ervilha seca verde partida cozida",
          "weight": "72,5g",
          "measure": "2 1/2 colheres de servir cheia",
          "page": 12
        },
        {
          "name": "Fava",
          "weight": "50g",
          "measure": "3 colheres de sopa",
          "page": 12
        },
        {
          "name": "Feijão azuki",
          "weight": "45g",
          "measure": "2 1/2 colheres de sopa",
          "page": 12
        },
        {
          "name": "Feijão branco",
          "weight": "48g",
          "measure": "1 1/2 colher de sopa",
          "page": 12
        },
        {
          "name": "Feijão carioca (50% de caldo)",
          "weight": "86g",
          "measure": "1 concha",
          "page": 12
        },
        {
          "name": "Feijão carioca (somente grãos)",
          "weight": "50g",
          "measure": "2 colheres de sopa",
          "page": 12
        },
        {
          "name": "Feijão preto",
          "weight": "80g",
          "measure": "1 concha média rasa",
          "page": 12
        },
        {
          "name": "Feijão vermelho",
          "weight": "55g",
          "measure": "1 concha pequena",
          "page": 12
        },
        {
          "name": "Grão-de-bico",
          "weight": "36g",
          "measure": "1 1/2 colher de sopa",
          "page": 12
        },
        {
          "name": "Lentilha",
          "weight": "48g",
          "measure": "2 colheres de sopa",
          "page": 13
        },
        {
          "name": "Soja cozida (somente grãos)",
          "weight": "43g",
          "measure": "1/2 colher de servir",
          "page": 13
        }
      ]
    },
    {
      "title": "GRUPO 10 - OLEAGINOSAS E SEMENTES - 55 Kcal (1 PORÇÃO)",
      "rows": [
        {
          "name": "Amêndoas",
          "weight": "10g",
          "measure": "10 Unidades",
          "page": 13
        },
        {
          "name": "Amendoim",
          "weight": "9g",
          "measure": "12 Unidades",
          "page": 13
        },
        {
          "name": "Avelã",
          "weight": "8g",
          "measure": "8 Unidades",
          "page": 13
        },
        {
          "name": "Castanha de caju",
          "weight": "10g",
          "measure": "4 Unidades",
          "page": 13
        },
        {
          "name": "Castanha do Brasil (Pará)",
          "weight": "8g",
          "measure": "2 Unidades",
          "page": 13
        },
        {
          "name": "Chia",
          "weight": "11g",
          "measure": "1 Colher de sopa",
          "page": 13
        },
        {
          "name": "Gergelim",
          "weight": "10g",
          "measure": "1 colher de sopa",
          "page": 13
        },
        {
          "name": "Linhaça",
          "weight": "11g",
          "measure": "1 colher de sopa",
          "page": 13
        },
        {
          "name": "Macadâmia",
          "weight": "9g",
          "measure": "3 Unidades",
          "page": 13
        },
        {
          "name": "Nozes",
          "weight": "9g",
          "measure": "4 Unidades",
          "page": 13
        },
        {
          "name": "Noz pecã",
          "weight": "9g",
          "measure": "2 Unidades",
          "page": 13
        },
        {
          "name": "Pinhão",
          "weight": "25g",
          "measure": "5 Unidades",
          "page": 13
        },
        {
          "name": "Pistache",
          "weight": "9g",
          "measure": "1 Punhado",
          "page": 13
        },
        {
          "name": "Semente de abóbora crua",
          "weight": "35g",
          "measure": "1 Colher de sopa rasa",
          "page": 13
        },
        {
          "name": "Semente de girassol crua",
          "weight": "34g",
          "measure": "2 Colheres de sopa cheia",
          "page": 13
        }
      ]
    },
    {
      "title": "GRUPO 11 - ÓLEOS E GORDURAS - 73 Kcal (1 PORÇÃO)",
      "rows": [
        {
          "name": "Azeite de oliva",
          "weight": "7,6ml",
          "measure": "1 Colher de sopa",
          "page": 14
        },
        {
          "name": "Creme vegetal",
          "weight": "10g",
          "measure": "1/2 Colher de sopa",
          "page": 14
        },
        {
          "name": "Manteiga",
          "weight": "9,8g",
          "measure": "1/2 Colher de sopa",
          "page": 14
        },
        {
          "name": "Margarina",
          "weight": "9,8g",
          "measure": "1/2 Colher de sopa",
          "page": 14
        },
        {
          "name": "Óleo vegetal composto de soja e oliva",
          "weight": "10ml",
          "measure": "1 Colher de sopa",
          "page": 14
        },
        {
          "name": "Óleo vegetal de canola",
          "weight": "8ml",
          "measure": "1 Colher de sopa",
          "page": 14
        },
        {
          "name": "Óleo vegetal de girassol",
          "weight": "8ml",
          "measure": "1 Colher de sopa",
          "page": 14
        },
        {
          "name": "Óleo vegetal de milho",
          "weight": "8ml",
          "measure": "1 Colher de sopa",
          "page": 14
        }
      ]
    },
    {
      "title": "GRUPO 12 - AÇÚCAR E DOCES - 110 Kcal (1 PORÇÃO)",
      "rows": [
        {
          "name": "Açúcar cristal",
          "weight": "28g",
          "measure": "1 Colher de sopa",
          "page": 15
        },
        {
          "name": "Açúcar mascavo fino",
          "weight": "25g",
          "measure": "1 colher de sopa",
          "page": 15
        },
        {
          "name": "Açúcar mascavo grosso",
          "weight": "27g",
          "measure": "1 1/2 Colher de sopa",
          "page": 15
        },
        {
          "name": "Açúcar refinado",
          "weight": "28g",
          "measure": "1 Colher de sopa",
          "page": 15
        },
        {
          "name": "Geleia de frutas",
          "weight": "34g",
          "measure": "1 Colher de sopa",
          "page": 15
        },
        {
          "name": "Melado",
          "weight": "32g",
          "measure": "2 Colheres de sopa",
          "page": 15
        },
        {
          "name": "Mel",
          "weight": "37,5g",
          "measure": "2 1/2 Colheres de sopa",
          "page": 15
        }
      ]
    }
  ]
};
