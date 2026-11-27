import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useState, useEffect } from 'react';
import SeletorEscuro from './SeletorEscuro';

const styles = StyleSheet.create({
  geral: {
    flex: 1,
    backgroundColor: '#030b04',
  },

  conteudo: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 12,
    justifyContent: 'center',
  },

  cabecalho: {
    marginBottom: 12,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fffaf2',
  },

  subtitulo: {
    fontSize: 13,
    color: '#a9c0b2',
    marginTop: 4,
  },

  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'stretch',
    justifyContent: 'center',
    gap: 14,
    width: '100%',
    maxWidth: 1000,
    alignSelf: 'center',
  },

  cardPapel: {
    flex: 1,
    minWidth: 190,
    maxWidth: 280,
    backgroundColor: '#081d18',
    padding: 14,
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 12,
  },

  cardDistribuicao: {
    flex: 2,
    minWidth: 290,
    backgroundColor: '#081d18',
    padding: 16,
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 12,
  },

  tituloCard: {
    color: '#fffaf2',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  texto1: {
    color: '#fffaf2',
    fontWeight: 'bold',
    fontSize: 14,
  },

  texto2: {
    color: '#a9c0b2',
    fontSize: 13,
  },

  legenda: {
    color: '#a9c0b2',
    fontSize: 12,
    marginTop: 5,
    marginBottom: 12,
    lineHeight: 18,
  },

  pickerContainer: {
  backgroundColor: '#081d18',
  borderWidth: 1,
  borderColor: '#285344',
  borderRadius: 10,
  overflow: 'hidden',
  marginTop: 6,
},

picker: {
  color: '#fffaf2',
  backgroundColor: 'transparent',
  height: 50,
  width: '100%',
  borderWidth: 0,
  outlineWidth: 0,
},

  resumo: {
    backgroundColor: '#0d2e26',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },

  separador: {
    height: 1,
    backgroundColor: '#285344',
    marginVertical: 10,
  },

  linhaResumo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },

  valorResumo: {
    color: '#c5dfce',
    fontSize: 17,
    fontWeight: 'bold',
  },

  pontosRestantes: {
    color: '#c5dfce',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 4,
  },

  cabecalhoLimite: {
    backgroundColor: '#0d2e26',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#396b57',
    padding: 12,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  limiteGeralLabel: {
    color: '#a9c0b2',
    fontSize: 13,
  },

  limiteGeralValor: {
    color: '#fffaf2',
    fontSize: 26,
    fontWeight: 'bold',
  },

  listaAtributos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },

  atributo: {
    width: '48%',
    minWidth: 130,
    backgroundColor: '#0a251d',
    borderWidth: 1,
    borderColor: '#193f30',
    borderRadius: 8,
    padding: 10,
    gap: 10,
  },

  nomeAtributo: {
    color: '#fffaf2',
    fontSize: 14,
    fontWeight: '600',
  },

  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },

  botao: {
    backgroundColor: '#0d2e26',
    width: 34,
    height: 34,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#396b57',
  },

  textoBotao: {
    color: '#fffaf2',
    fontSize: 20,
    fontWeight: 'bold',
  },

  valorAtributo: {
    color: '#fffaf2',
    fontSize: 17,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  rodapeDistribuicao: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#285344',
  },

  botaoSalvar: {
    backgroundColor: '#194b37',
    borderWidth: 1,
    borderColor: '#4b8767',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 46,
    marginTop: 12,
  },

  textoSalvar: {
    color: '#fffaf2',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default function App({ route, navigation }) {
  const fichaId = route?.params?.fichaId;
  const carne = route?.params?.carne ?? 0;
  const mente = route?.params?.mente ?? 0;
  const determinacao = route?.params?.determinacao ?? 0;
  const [papel, setPapel] = useState('Age');
  const limBonus = Math.max(carne, determinacao);
  const [limClasse, setLimClasse] = useState(15);
  const [limGeral, setLimGeral] = useState(15);
  const [limTorso, setLimTorso] = useState(1);
  const [limBracoD, setLimBracoD] = useState(1);
  const [limBracoE, setLimBracoE] = useState(1);
  const [limPernaD, setLimPernaD] = useState(1);
  const [limPernaE, setLimPernaE] = useState(1);
  const pontoLimite =
    limGeral - (limTorso + limBracoD + limBracoE + limPernaD + limPernaE);

  useEffect(() => {
    let atributos = [limTorso, limBracoD, limBracoE, limPernaD, limPernaE];

    let soma = atributos.reduce((total, valor) => total + valor, 0);
    let excesso = soma - limGeral;
    let i = 0;

    while (excesso > 0) {
      if (atributos[i] > 1) {
        atributos[i] -= 1;
        excesso -= 1;
      }

      i = (i + 1) % atributos.length;
    }

    setLimTorso(atributos[0]);
    setLimBracoD(atributos[1]);
    setLimBracoE(atributos[2]);
    setLimPernaD(atributos[3]);
    setLimPernaE(atributos[4]);
  }, [limGeral]);

  useEffect(() => {
    switch (papel) {
      case 'Age':
      case 'Produz':
      case 'Resolve':
        setLimClasse(15);
        break;

      case 'Protege':
        setLimClasse(20);
        break;

      case 'Comanda':
      case 'Cuida':
      case 'Sabe':
        setLimClasse(10);
        break;
    }
  }, [papel]);

  useEffect(() => {
    setLimGeral(limClasse + limBonus);
  }, [limClasse, limBonus]);

  async function cadastrarLimite() {
    if (!fichaId) {
      Alert.alert('Erro', 'Não foi possível identificar a ficha.');
      return;
    }

    try {
      const resposta = await fetch('http://localhost:3000/cadastrarLimite', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fichaId,
          papel,
          limGeral,
          limTorso,
          limBracoD,
          limBracoE,
          limPernaD,
          limPernaE,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          dados.mensagem || 'Não foi possível atualizar a ficha.'
        );
      }

      Alert.alert(
        'Sucesso',
        dados.mensagem || 'Limites salvos com sucesso.',
        []
      );

      navigation.navigate('fichaDetalhes', {
        fichaId: fichaId,
        papel: papel,
        mente: mente,
      });
    } catch (erro) {
      Alert.alert('Erro', erro.message || 'Falha ao atualizar a ficha.');
    }
  }

  return (
    <ScrollView
      style={styles.geral}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.cabecalho}></View>

      <View style={styles.container}>
        <View style={styles.cardPapel}>
          <Text style={styles.tituloCard}>Seu papel</Text>
          <View style={styles.pickerContainer}>
            <SeletorEscuro
              valor={papel}
              aoSelecionar={setPapel}
              placeholder="Selecione um Papel"
              opcoes={[
                { label: 'Quem Age', value: 'Age' },
                { label: 'Quem Comanda', value: 'Comanda' },
                { label: 'Quem Cuida', value: 'Cuida' },
                { label: 'Quem Produz', value: 'Produz' },
                { label: 'Quem Protege', value: 'Protege' },
                { label: 'Quem Resolve', value: 'Resolve' },
                { label: 'Quem Sabe', value: 'Sabe' },
              ]}
            />
          </View>

          <View style={styles.resumo}>
            <View style={styles.linhaResumo}>
              <Text style={styles.texto2}>Papel escolhido</Text>
            </View>

            <Text style={styles.texto1}>Quem {papel}</Text>

            <View style={styles.separador} />
          </View>

          <View style={styles.resumo}>
            <View style={styles.linhaResumo}>
              <Text style={styles.texto2}>Bônus dos atributos</Text>
              <Text style={styles.valorResumo}>{limBonus}</Text>
            </View>

            <View style={styles.linhaResumo}>
              <Text style={styles.texto2}>Limite da classe</Text>
              <Text style={styles.valorResumo}>{limClasse}</Text>
            </View>

            <View style={styles.linhaResumo}>
              <Text style={styles.texto2}>Limite geral</Text>
              <Text style={styles.valorResumo}>{limGeral}</Text>
            </View>
          </View>
        </View>

        <View style={styles.cardDistribuicao}>
          <View style={styles.cabecalhoLimite}>
            <View>
              <Text style={styles.limiteGeralLabel}>Geral</Text>
              <Text style={styles.limiteGeralValor}>{limGeral}</Text>
            </View>

            <View>
              <Text style={styles.limiteGeralLabel}>Pontos</Text>
              <Text style={styles.limiteGeralValor}>{pontoLimite}</Text>
            </View>
          </View>

          <View style={styles.listaAtributos}>
            <View style={styles.atributo}>
              <Text style={styles.nomeAtributo}>Torso</Text>

              <View style={styles.controles}>
                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (pontoLimite > 0) {
                      setLimTorso(limTorso + 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>+</Text>
                </TouchableOpacity>

                <Text style={styles.valorAtributo}>{limTorso}</Text>

                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (limTorso > 1) {
                      setLimTorso(limTorso - 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>−</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.atributo}>
              <Text style={styles.nomeAtributo}>Braço direito</Text>

              <View style={styles.controles}>
                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (pontoLimite > 0) {
                      setLimBracoD(limBracoD + 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>+</Text>
                </TouchableOpacity>

                <Text style={styles.valorAtributo}>{limBracoD}</Text>

                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (limBracoD > 1) {
                      setLimBracoD(limBracoD - 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>−</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.atributo}>
              <Text style={styles.nomeAtributo}>Braço esquerdo</Text>

              <View style={styles.controles}>
                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (pontoLimite > 0) {
                      setLimBracoE(limBracoE + 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>+</Text>
                </TouchableOpacity>

                <Text style={styles.valorAtributo}>{limBracoE}</Text>

                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (limBracoE > 1) {
                      setLimBracoE(limBracoE - 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>−</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.atributo}>
              <Text style={styles.nomeAtributo}>Perna direita</Text>

              <View style={styles.controles}>
                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (pontoLimite > 0) {
                      setLimPernaD(limPernaD + 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>+</Text>
                </TouchableOpacity>

                <Text style={styles.valorAtributo}>{limPernaD}</Text>

                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (limPernaD > 1) {
                      setLimPernaD(limPernaD - 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>−</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.atributo}>
              <Text style={styles.nomeAtributo}>Perna esquerda</Text>

              <View style={styles.controles}>
                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (pontoLimite > 0) {
                      setLimPernaE(limPernaE + 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>+</Text>
                </TouchableOpacity>

                <Text style={styles.valorAtributo}>{limPernaE}</Text>

                <TouchableOpacity
                  style={styles.botao}
                  onPress={() => {
                    if (limPernaE > 1) {
                      setLimPernaE(limPernaE - 1);
                    }
                  }}
                >
                  <Text style={styles.textoBotao}>−</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.rodapeDistribuicao}>
            <TouchableOpacity
              style={styles.botaoSalvar}
              onPress={cadastrarLimite}
              activeOpacity={0.75}
            >
              <Text style={styles.textoSalvar}>Continuar →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
