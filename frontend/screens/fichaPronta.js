import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

const styles = StyleSheet.create({
  geral: {
    flex: 1,
    backgroundColor: '#030b04',
  },

  centralizado: {
    flex: 1,
    backgroundColor: '#030b04',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 15,
  },

  conteudo: {
    padding: 12,
    paddingBottom: 30,
    gap: 12,
  },

  cardIdentificacao: {
    backgroundColor: '#081d18',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 14,
  },

  nomePersonagem: {
    color: '#fffaf2',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  dadosIdentificacao: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },

  textoSecundario: {
    color: '#a9c0b2',
    fontSize: 14,
    marginBottom: 4,
  },

  linhaCards: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },

  cardMetade: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#081d18',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 12,
  },

  card: {
    backgroundColor: '#081d18',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 12,
  },

  tituloSecao: {
    color: '#fffaf2',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  linhaValor: {
    backgroundColor: '#0d2e26',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },

  nomeValor: {
    color: '#fffaf2',
    fontSize: 14,
    flexShrink: 1,
  },

  numeroValor: {
    color: '#fffaf2',
    fontSize: 17,
    fontWeight: 'bold',
  },

  linhaControle: {
    backgroundColor: '#0d2e26',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    paddingVertical: 7,
    paddingHorizontal: 10,
    marginBottom: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 5,
  },

  nomeControle: {
    color: '#fffaf2',
    fontSize: 13,
    flexShrink: 1,
  },

  botoesControle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  botaoControle: {
    backgroundColor: '#081d18',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 4,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoBotao: {
    color: '#fffaf2',
    fontSize: 17,
    fontWeight: 'bold',
  },

  numeroControle: {
    color: '#fffaf2',
    fontSize: 14,
    fontWeight: 'bold',
    minWidth: 42,
    textAlign: 'center',
  },

  desativado: {
    opacity: 0.35,
  },

  gradeEstresse: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  itemEstresse: {
    flexBasis: '30%',
    flexGrow: 1,
    minWidth: 200,
  },

  gradeHabilidades: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  cardHabilidade: {
    backgroundColor: '#0d2e26',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 12,
    flexBasis: '30%',
    flexGrow: 1,
    minWidth: 190,
  },

  nomeHabilidade: {
    color: '#fffaf2',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  descricao: {
    color: '#a9c0b2',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },

  mensagem: {
    color: '#a9c0b2',
    fontSize: 15,
    textAlign: 'center',
  },

  botaoTentar: {
    backgroundColor: '#0d2e26',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 12,
  },
});

const API_URL = 'http://localhost:3000';

const atributos = [
  ['Carne', 'carne'],
  ['Força', 'forca'],
  ['Prontidão', 'prontidao'],
  ['Determinação', 'determinacao'],
  ['Mente', 'mente'],
];

const aspectos = [
  ['Coragem', 'coragem'],
  ['Dor', 'dor'],
  ['Fôlego', 'folego'],
  ['Proteção', 'protecao'],
  ['Velocidade', 'velocidade'],
];

const partesCorpo = [
  ['Geral', 'geralAtual', 'geral'],
  ['Torso', 'torsoAtual', 'torso'],
  ['Braço Esquerdo', 'bracoEAtual', 'bracoE'],
  ['Braço Direito', 'bracoDAtual', 'bracoD'],
  ['Perna Esquerda', 'pernaEAtual', 'pernaE'],
  ['Perna Direita', 'pernaDAtual', 'pernaD'],
];

function LinhaValor({ nome, valor }) {
  return (
    <View style={styles.linhaValor}>
      <Text style={styles.nomeValor}>{nome}</Text>
      <Text style={styles.numeroValor}>{valor ?? '-'}</Text>
    </View>
  );
}

function Controle({
  nome,
  valor,
  maximo,
  mostrarMaximo = false,
  bloqueado,
  onAlterar,
}) {
  const atual = Number(valor ?? 0);
  const limite = Number(maximo ?? 0);

  return (
    <View style={styles.linhaControle}>
      <Text style={styles.nomeControle}>{nome}</Text>

      <View style={styles.botoesControle}>
        <TouchableOpacity
          style={[
            styles.botaoControle,
            (bloqueado || atual <= 0) && styles.desativado,
          ]}
          disabled={bloqueado || atual <= 0}
          onPress={() => onAlterar(-1)}
        >
          <Text style={styles.textoBotao}>−</Text>
        </TouchableOpacity>

        <Text style={styles.numeroControle}>
          {valor ?? '-'}
          {mostrarMaximo ? ` / ${maximo ?? '-'}` : ''}
        </Text>

        <TouchableOpacity
          style={[
            styles.botaoControle,
            (bloqueado || (mostrarMaximo && atual >= limite)) &&
              styles.desativado,
          ]}
          disabled={bloqueado || (mostrarMaximo && atual >= limite)}
          onPress={() => onAlterar(1)}
        >
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function FichaPronta({ route }) {
  const fichaId = route?.params?.fichaId;

  const [ficha, setFicha] = useState(null);
  const [limites, setLimites] = useState(null);
  const [habilidades, setHabilidades] = useState([]);

  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  const buscarFicha = useCallback(
    async (signal) => {
      try {
        setCarregando(true);
        setErro('');

        if (!fichaId) {
          throw new Error('ID da ficha não informado.');
        }

        const resposta = await fetch(`${API_URL}/fichaPronta/${fichaId}`, {
          signal,
        });

        const dados = await resposta.json();

        if (!resposta.ok || !dados.sucesso) {
          throw new Error(dados.mensagem || 'Erro ao carregar ficha.');
        }

        if (!signal?.aborted) {
          setFicha(dados.ficha);
          setLimites(dados.limites);
          setHabilidades(dados.habilidades ?? []);
        }
      } catch (error) {
        if (!signal?.aborted) {
          setErro(error.message);
        }
      } finally {
        if (!signal?.aborted) {
          setCarregando(false);
        }
      }
    },
    [fichaId]
  );

  useFocusEffect(
    useCallback(() => {
      const controller = new AbortController();

      buscarFicha(controller.signal);

      return () => controller.abort();
    }, [buscarFicha])
  );

  async function alterarValor(campo, variacao, tipo) {
    if (salvando) return;

    setSalvando(true);

    try {
      const resposta = await fetch(`${API_URL}/fichaPronta/${fichaId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          campo,
          variacao,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok || !dados.sucesso) {
        throw new Error(dados.mensagem || 'Erro ao salvar alteração.');
      }

      if (tipo === 'ficha') {
        setFicha((anterior) => ({
          ...anterior,
          [campo]: dados.valor,
        }));
      } else {
        setLimites((anterior) => ({
          ...anterior,
          [campo]: dados.valor,
        }));
      }
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" color="#a9c0b2" />
        <Text style={styles.mensagem}>Carregando ficha...</Text>
      </View>
    );
  }

  if (erro || !ficha) {
    return (
      <View style={styles.centralizado}>
        <Text style={styles.mensagem}>{erro || 'Ficha não encontrada.'}</Text>

        <TouchableOpacity
          style={styles.botaoTentar}
          onPress={() => buscarFicha()}
        >
          <Text style={styles.textoBotao}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.geral}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        {/* IDENTIFICAÇÃO */}
        <View style={styles.cardIdentificacao}>
          <Text style={styles.nomePersonagem}>{ficha.nome || 'Sem nome'}</Text>

          <View style={styles.dadosIdentificacao}>
            <Text style={styles.textoSecundario}>
              Papel: {ficha.papel || '-'}
            </Text>

            <Text style={styles.textoSecundario}>
              Motivação: {ficha.motivacao || '-'}
            </Text>
          </View>
        </View>

        {/* ATRIBUTOS E ASPECTOS */}
        <View style={styles.linhaCards}>
          <View style={styles.cardMetade}>
            <Text style={styles.tituloSecao}>Atributos</Text>

            {atributos.map(([nome, campo]) => (
              <LinhaValor key={campo} nome={nome} valor={ficha[campo]} />
            ))}
          </View>

          <View style={styles.cardMetade}>
            <Text style={styles.tituloSecao}>Aspectos</Text>

            {aspectos.map(([nome, campo]) =>
              campo === 'coragem' ? (
                <Controle
                  key={campo}
                  nome={nome}
                  valor={ficha[campo]}
                  bloqueado={salvando}
                  onAlterar={(variacao) =>
                    alterarValor('coragem', variacao, 'ficha')
                  }
                />
              ) : (
                <LinhaValor key={campo} nome={nome} valor={ficha[campo]} />
              )
            )}
          </View>
        </View>

        {/* ESTRESSE */}
        <View style={styles.card}>
          <Text style={styles.tituloSecao}>Estresse Corporal</Text>

          {limites ? (
            <View style={styles.gradeEstresse}>
              {partesCorpo.map(([nome, campo, maximo]) => (
                <View key={campo} style={styles.itemEstresse}>
                  <Controle
                    nome={nome}
                    valor={limites[campo]}
                    maximo={limites[maximo]}
                    mostrarMaximo
                    bloqueado={salvando}
                    onAlterar={(variacao) =>
                      alterarValor(campo, variacao, 'limites')
                    }
                  />
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.mensagem}>Nenhum limite cadastrado.</Text>
          )}
        </View>

        {/* HABILIDADES */}
        <View style={styles.card}>
          <Text style={styles.tituloSecao}>Habilidades</Text>

          {habilidades.length > 0 ? (
            <View style={styles.gradeHabilidades}>
              {habilidades.map((habilidade) => (
                <View key={habilidade.id} style={styles.cardHabilidade}>
                  <Text style={styles.nomeHabilidade}>
                    {habilidade.nome || 'Sem nome'}
                  </Text>

                  <Text style={styles.textoSecundario}>
                    Custo: {habilidade.custo ?? '-'}
                  </Text>

                  <Text style={styles.textoSecundario}>
                    Papel: {habilidade.papel || '-'}
                  </Text>

                  <Text style={styles.descricao}>
                    {habilidade.descricao || 'Sem descrição cadastrada.'}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.mensagem}>Nenhuma habilidade cadastrada.</Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
