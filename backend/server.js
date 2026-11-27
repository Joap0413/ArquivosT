const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const conexao = require('./dbconfig');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/usuarios', async (req, res) => {
  const { nick, senha } = req.body;

  if (!nick || !senha) {
    return res.status(400).json({
      mensagem: 'Apelido e senha são obrigatórios.',
    });
  }

  try {
    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const sql = `
      INSERT INTO usuario (nick, senha)
      VALUES (?, ?)
    `;

    conexao.query(sql, [nick, senhaCriptografada], (erro, resultado) => {
      if (erro) {
        console.error('Erro ao cadastrar usuário:', erro);

        return res.status(500).json({
          mensagem: 'Erro ao cadastrar usuário.',
        });
      }

      return res.status(201).json({
        mensagem: 'Usuário cadastrado com sucesso!',
        usuarioId: resultado.insertId,
      });
    });
  } catch (erro) {
    console.error('Erro ao criptografar senha:', erro);

    return res.status(500).json({
      mensagem: 'Erro interno ao cadastrar usuário.',
    });
  }
});

app.get('/usuarios', (req, res) => {
  const sql = 'SELECT * FROM usuario';

  conexao.query(sql, (erro, resultado) => {
    if (erro) {
      console.log(erro);
      return res.status(500).json({
        mensagem: 'Erro ao buscar usuários',
      });
    }
    res.json(resultado);
  });
});

app.post('/login', (req, res) => {
  const { nick, senha } = req.body;

  if (!nick || !senha) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Informe o apelido e a senha.',
    });
  }

  const query = 'SELECT * FROM usuario WHERE nick = ?';

  conexao.query(query, [nick], async (erro, resultado) => {
    if (erro) {
      console.log('Erro ao buscar usuário:', erro);

      return res.status(500).json({
        sucesso: false,
        mensagem: 'Erro ao buscar usuário.',
      });
    }

    if (resultado.length === 0) {
      return res.status(401).json({
        sucesso: false,
        mensagem: 'Apelido ou senha incorretos.',
      });
    }

    const usuario = resultado[0];

    try {
      const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

      if (!senhaCorreta) {
        return res.status(401).json({
          sucesso: false,
          mensagem: 'Apelido ou senha incorretos.',
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: 'Login bem-sucedido!',
        usuario: {
          id: usuario.id,
          nick: usuario.nick,
        },
      });
    } catch (erro) {
      console.log('Erro ao verificar senha:', erro);

      return res.status(500).json({
        sucesso: false,
        mensagem: 'Erro ao verificar senha.',
      });
    }
  });
});

app.post('/cadastrarFicha', (req, res) => {
  console.log('Entrou na rota cadastrarFicha');

  const {
    carne,
    forca,
    prontidao,
    determinacao,
    mente,
    coragem,
    dor,
    folego,
    protecao,
    velocidade,
    maxCarne,
    maxForca,
    maxProntidao,
    maxDeterminacao,
    maxMente,
    usuarioId,
  } = req.body;

  if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'ID do usuário inválido ou não informado',
    });
  }

  const sql = `
    INSERT INTO ficha (
      carne, forca, prontidao, determinacao, mente,
      coragem, dor, folego, protecao, velocidade,
      maxCarne, maxForca, maxProntidao,
      maxDeterminacao, maxMente, usuarioId
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  conexao.query(
    sql,
    [
      carne,
      forca,
      prontidao,
      determinacao,
      mente,
      coragem,
      dor,
      folego,
      protecao,
      velocidade,
      maxCarne,
      maxForca,
      maxProntidao,
      maxDeterminacao,
      maxMente,
      usuarioId,
    ],
    (erro, resultadoFicha) => {
      if (erro) {
        console.error('Erro ao cadastrar ficha:', erro);

        return res.status(500).json({
          mensagem: 'Erro ao cadastrar ficha',
        });
      }

      const fichaId = resultadoFicha.insertId;

      const sqlLimite = `
        INSERT INTO limitePE (fichaId)
        VALUES (?)
      `;

      conexao.query(sqlLimite, [fichaId], (erroLimite) => {
        if (erroLimite) {
          console.error('Erro ao cadastrar limitePE:', erroLimite);

          return res.status(500).json({
            mensagem: 'Ficha cadastrada, mas houve erro ao criar os limites',
            fichaId,
          });
        }

        return res.status(201).json({
          mensagem: 'Ficha cadastrada com sucesso',
          fichaId: fichaId,
        });
      });
    }
  );
});

app.put('/cadastrarLimite', async (req, res) => {
  console.log('Entrou na Rota');

  const {
    fichaId,
    papel,
    limGeral,
    limTorso,
    limBracoD,
    limBracoE,
    limPernaD,
    limPernaE,
  } = req.body;

  const sqlFicha = `
    UPDATE ficha
    SET papel = ?
    WHERE id = ?
  `;

  conexao.query(sqlFicha, [papel, fichaId], (erro, resultado) => {
    if (erro) {
      console.log(erro);
      return res.status(500).json({
        mensagem: 'Erro ao atualizar ficha',
      });
    }

    const sqlLimite = `
        UPDATE limitePE
        SET geral = ?,
            torso = ?,
            bracoD = ?,
            bracoE = ?,
            pernaD = ?,
            pernaE = ?
        WHERE fichaId = ?
      `;

    conexao.query(
      sqlLimite,
      [limGeral, limTorso, limBracoD, limBracoE, limPernaD, limPernaE, fichaId],
      (erro, resultado) => {
        if (erro) {
          console.log(erro);
          return res.status(500).json({
            mensagem: 'Erro ao atualizar os limites',
          });
        }

        if (resultado.affectedRows === 0) {
          return res.status(404).json({
            mensagem: 'Limites não encontrados para esta ficha',
          });
        }

        res.json({
          mensagem: 'Ficha e limites atualizados com sucesso',
        });
      }
    );
  });
});

app.put('/salvarFicha', (req, res) => {
  const { fichaId, nome, motivacao, conhecimentos } = req.body;

  if (!fichaId || !nome?.trim() || !motivacao || !conhecimentos) {
    return res.status(400).json({
      mensagem: 'Preencha o nome, a motivação e os dados da ficha.',
    });
  }

  const chaves = [
    'duelo',
    'emocional',
    'engenhosidade',
    'esforco',
    'mistico',
    'mundo',
    'rastro',
    'reflexos',
    'saber',
    'social',
  ];

  const valores = chaves.map((chave) =>
    conhecimentos[chave] === true ? 1 : 0
  );

  const sqlFicha = `
    UPDATE ficha
    SET nome = ?, motivacao = ?
    WHERE id = ?
  `;

  conexao.query(
    sqlFicha,
    [nome.trim(), motivacao, fichaId],
    (erro, resultado) => {
      if (erro) {
        console.error('Erro ao atualizar ficha:', erro);

        return res.status(500).json({
          mensagem: 'Erro ao atualizar o nome e a motivação.',
        });
      }

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensagem: 'Ficha não encontrada.',
        });
      }

      const sqlConhecimentos = `
        INSERT INTO conhecimentos (
          fichaId,
          duelo,
          emocional,
          engenhosidade,
          esforco,
          mistico,
          mundo,
          rastro,
          reflexos,
          saber,
          social
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          duelo = VALUES(duelo),
          emocional = VALUES(emocional),
          engenhosidade = VALUES(engenhosidade),
          esforco = VALUES(esforco),
          mistico = VALUES(mistico),
          mundo = VALUES(mundo),
          rastro = VALUES(rastro),
          reflexos = VALUES(reflexos),
          saber = VALUES(saber),
          social = VALUES(social)
      `;

      conexao.query(
        sqlConhecimentos,
        [fichaId, ...valores],
        (erroConhecimentos) => {
          if (erroConhecimentos) {
            console.error('Erro ao salvar conhecimentos:', erroConhecimentos);

            return res.status(500).json({
              mensagem: 'Erro ao salvar os conhecimentos.',
            });
          }

          return res.json({
            mensagem: 'Ficha salva com sucesso!',
          });
        }
      );
    }
  );
});

app.put('/salvarHabilidades', (req, res) => {
  const { fichaId, habilidades } = req.body;

  console.log('Entrou na rota salvarHabilidades');
  console.log('Ficha:', fichaId);
  console.log('Habilidades:', habilidades);

  if (!fichaId || !Array.isArray(habilidades) || habilidades.length !== 2) {
    return res.status(400).json({
      mensagem: 'Dados das habilidades inválidos.',
    });
  }

  conexao.query(
    'SELECT id FROM ficha WHERE id = ?',
    [fichaId],
    (erro, resultado) => {
      if (erro) {
        console.error('Erro ao buscar ficha:', erro);

        return res.status(500).json({
          mensagem: 'Erro ao verificar a ficha.',
        });
      }

      if (resultado.length === 0) {
        return res.status(404).json({
          mensagem: 'Ficha não encontrada.',
        });
      }

      conexao.query(
        'DELETE FROM habilidades WHERE fichaId = ?',
        [fichaId],
        (erro) => {
          if (erro) {
            console.error('Erro ao remover habilidades:', erro);

            return res.status(500).json({
              mensagem: 'Erro ao atualizar as habilidades.',
            });
          }

          const sql = `
  INSERT INTO habilidades
    (nome, custo, descricao, papel, fichaId)
  VALUES (?, ?, ?, ?, ?)
`;

          let indice = 0;

          function inserirProxima() {
            if (indice >= habilidades.length) {
              return res.status(200).json({
                mensagem: 'Habilidades registradas com sucesso!',
              });
            }

            const habilidade = habilidades[indice];

            conexao.query(
              sql,
              [
                habilidade.nome,
                habilidade.custo ?? null,
                habilidade.descricao,
                habilidade.papel ?? null,
                fichaId,
              ],
              (erro) => {
                if (erro) {
                  console.error('Erro ao inserir habilidade:', erro);

                  return res.status(500).json({
                    mensagem: 'Erro ao registrar uma habilidade.',
                    erro: erro.message,
                  });
                }

                indice++;
                inserirProxima();
              }
            );
          }

          inserirProxima();
        }
      );
    }
  );
});

app.get('/fichaPronta/:fichaId', (req, res) => {
  const fichaId = Number(req.params.fichaId);

  if (!Number.isInteger(fichaId) || fichaId <= 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'ID da ficha inválido',
    });
  }

  const sqlFicha = 'SELECT * FROM ficha WHERE id = ?';
  const sqlLimites = 'SELECT * FROM limitepe WHERE fichaId = ?';
  const sqlHabilidades =
    'SELECT * FROM habilidades WHERE fichaId = ? ORDER BY id';

  conexao.query(sqlFicha, [fichaId], (erro, resultadoFicha) => {
    if (erro) {
      console.log(erro);
      return res.status(500).json({
        sucesso: false,
        mensagem: 'Erro ao buscar ficha',
      });
    }

    if (resultadoFicha.length === 0) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Ficha não encontrada',
      });
    }

    conexao.query(sqlLimites, [fichaId], (erro, resultadoLimites) => {
      if (erro) {
        console.log(erro);
        return res.status(500).json({
          sucesso: false,
          mensagem: 'Erro ao buscar limites',
        });
      }

      conexao.query(sqlHabilidades, [fichaId], (erro, resultadoHabilidades) => {
        if (erro) {
          console.log(erro);
          return res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao buscar habilidades',
          });
        }

        return res.json({
          sucesso: true,
          ficha: resultadoFicha[0],
          limites: resultadoLimites[0] ?? null,
          habilidades: resultadoHabilidades,
        });
      });
    });
  });
});

app.put('/fichaPronta/:fichaId', (req, res) => {
  const fichaId = Number(req.params.fichaId);
  const { campo, variacao } = req.body;

  if (!Number.isInteger(fichaId) || fichaId <= 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'ID inválido',
    });
  }

  if (variacao !== 1 && variacao !== -1) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Variação inválida',
    });
  }

  const camposEstresse = {
    geralAtual: 'geral',
    torsoAtual: 'torso',
    bracoEAtual: 'bracoE',
    bracoDAtual: 'bracoD',
    pernaEAtual: 'pernaE',
    pernaDAtual: 'pernaD',
  };

  let sql;
  let parametros;

  if (campo === 'coragem') {
    sql = `
      UPDATE ficha
      SET coragem = GREATEST(
        0,
        COALESCE(coragem, 0) + ?
      )
      WHERE id = ?
    `;

    parametros = [variacao, fichaId];
  } else if (Object.hasOwn(camposEstresse, campo)) {
    const limite = camposEstresse[campo];

    sql = `
      UPDATE limitepe
      SET ?? = LEAST(
        GREATEST(COALESCE(??, 0) + ?, 0),
        GREATEST(COALESCE(??, 0), 0)
      )
      WHERE fichaId = ?
    `;

    parametros = [campo, campo, variacao, limite, fichaId];
  } else {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Campo não permitido',
    });
  }

  conexao.query(sql, parametros, (erro, resultado) => {
    if (erro) {
      console.log(erro);
      return res.status(500).json({
        sucesso: false,
        mensagem: 'Erro ao atualizar valor',
      });
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Registro não encontrado',
      });
    }

    const tabela = campo === 'coragem' ? 'ficha' : 'limitepe';
    const colunaId = campo === 'coragem' ? 'id' : 'fichaId';

    conexao.query(
      `SELECT ?? AS valor FROM ?? WHERE ?? = ?`,
      [campo, tabela, colunaId, fichaId],
      (erro, resultadoValor) => {
        if (erro) {
          console.log(erro);
          return res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao consultar valor atualizado',
          });
        }

        return res.json({
          sucesso: true,
          campo,
          valor: resultadoValor[0].valor,
        });
      }
    );
  });
});

app.get('/fichasUsuario/:usuarioId', (req, res) => {
  const usuarioId = Number(req.params.usuarioId);

  if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'ID do usuário inválido',
    });
  }

  const sql = `
    SELECT
      id,
      nome,
      papel,
      motivacao,
      carne,
      forca,
      prontidao,
      determinacao,
      mente,
      coragem
    FROM ficha
    WHERE usuarioId = ?
    ORDER BY id DESC
  `;

  conexao.query(sql, [usuarioId], (erro, resultado) => {
    if (erro) {
      console.log(erro);

      return res.status(500).json({
        sucesso: false,
        mensagem: 'Erro ao buscar fichas do usuário',
      });
    }

    return res.json({
      sucesso: true,
      fichas: resultado,
    });
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
