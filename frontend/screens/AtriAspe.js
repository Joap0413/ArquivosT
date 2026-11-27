import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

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

  card1: {
    flex: 2,
    minWidth: 290,
    backgroundColor: '#081d18',
    padding: 16,
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 12,
  },

  card2: {
    flex: 1,
    minWidth: 220,
    backgroundColor: '#081d18',
    padding: 16,
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 12,
    justifyContent: 'center',
  },

  tituloCard: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#fffaf2',
    marginBottom: 14,
  },

  atributo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 12,
    gap: 8,
  },

  textoAtributo: {
    color: '#fffaf2',
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
  },

  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fffaf2',
  },

  valorAtributo: {
    color: '#fffaf2',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    minWidth: 22,
  },

  linhaDerivado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#193a2e',
  },

  textoDerivado: {
    color: '#c2d5c9',
    fontSize: 14,
  },

  valorDerivado: {
    color: '#fffaf2',
    fontSize: 16,
    fontWeight: 'bold',
  },

  separador: {
    height: 1,
    backgroundColor: '#396b57',
    marginVertical: 12,
  },

  pontos: {
    color: '#c5dfce',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 14,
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
  },

  textoSalvar: {
    color: '#fffaf2',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default function App({ navigation }) {
  const [carne, setCarne] = useState(0);
  const [forca, setForca] = useState(0);
  const [prontidao, setProntidao] = useState(0);
  const [determinacao, setDeterminacao] = useState(0);
  const [mente, setMente] = useState(0);
  const coragem = Math.floor((mente + determinacao) / 2);
  const dor = Math.floor((forca + prontidao) / 2);
  const folego = Math.floor((carne + determinacao) / 2);
  const protecao = Math.floor((carne + prontidao) / 2);
  const velocidade = Math.floor((prontidao + determinacao) / 2);
  const [pontoAtributo, setPontoAtributo] = useState(10);
  const maxCarne = 10;
  const maxForca = 10;
  const maxProntidao = 10;
  const maxDeterminacao = 10;
  const maxMente = 10;


async function cadastrarFicha() {
  try {
    // Recupera o usuário logado
    const usuarioSalvo = await AsyncStorage.getItem('usuarioLogado');

    if (!usuarioSalvo) {
      Alert.alert('Erro', 'Você precisa estar logado para criar uma ficha.');
      return;
    }

    const usuario = JSON.parse(usuarioSalvo);
    const usuarioId = Number(usuario.id);

    if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
      Alert.alert('Erro', 'Não foi possível identificar o usuário logado.');
      return;
    }

    // Envia os dados para o backend
    const resposta = await fetch('http://localhost:3000/cadastrarFicha', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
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
      }),
    });

    const dados = await resposta.json();

    console.log('Resposta do backend:', dados);
    console.log('Status HTTP:', resposta.status);

    if (!resposta.ok) {
      throw new Error(dados.mensagem || 'Erro ao cadastrar ficha.');
    }

    if (dados.fichaId == null) {
      throw new Error('O servidor não retornou fichaId.');
    }

    console.log('ID da ficha criada:', dados.fichaId);

    if (!navigation) {
      throw new Error('O objeto navigation não está disponível.');
    }

    // Navega para a próxima etapa
    navigation.navigate('Ficha2', {
      fichaId: dados.fichaId,
      carne,
      determinacao,
      mente,
    });

    console.log('Navegação para Ficha2 solicitada.');

  } catch (erro) {
    console.error('Erro ao cadastrar ficha:', erro);

    Alert.alert(
      'Erro',
      erro.message || 'Não foi possível cadastrar a ficha.'
    );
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
        <View style={styles.card1}>
          <Text style={styles.tituloCard}>Atributos</Text>
          <View style={styles.atributo}>
            <Text style={styles.textoAtributo}>Carne:</Text>

            <View style={styles.controles}>
              <TouchableOpacity
                onPress={() => {
                  if (pontoAtributo > 0) {
                    setCarne(carne + 1);
                    setPontoAtributo(pontoAtributo - 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>+</Text>
              </TouchableOpacity>

              <Text style={styles.valorAtributo}>{carne}</Text>

              <TouchableOpacity
                onPress={() => {
                  if (carne > 0) {
                    setCarne(carne - 1);
                    setPontoAtributo(pontoAtributo + 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>-</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.atributo}>
            <Text style={styles.textoAtributo}>Força:</Text>

            <View style={styles.controles}>
              <TouchableOpacity
                onPress={() => {
                  if (pontoAtributo > 0) {
                    setForca(forca + 1);
                    setPontoAtributo(pontoAtributo - 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>+</Text>
              </TouchableOpacity>

              <Text style={styles.valorAtributo}>{forca}</Text>

              <TouchableOpacity
                onPress={() => {
                  if (forca > 0) {
                    setForca(forca - 1);
                    setPontoAtributo(pontoAtributo + 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>-</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.atributo}>
            <Text style={styles.textoAtributo}>Prontidão:</Text>

            <View style={styles.controles}>
              <TouchableOpacity
                onPress={() => {
                  if (pontoAtributo > 0) {
                    setProntidao(prontidao + 1);
                    setPontoAtributo(pontoAtributo - 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>+</Text>
              </TouchableOpacity>

              <Text style={styles.valorAtributo}>{prontidao}</Text>

              <TouchableOpacity
                onPress={() => {
                  if (prontidao > 0) {
                    setProntidao(prontidao - 1);
                    setPontoAtributo(pontoAtributo + 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>-</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.atributo}>
            <Text style={styles.textoAtributo}>Determinação:</Text>

            <View style={styles.controles}>
              <TouchableOpacity
                onPress={() => {
                  if (pontoAtributo > 0) {
                    setDeterminacao(determinacao + 1);
                    setPontoAtributo(pontoAtributo - 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>+</Text>
              </TouchableOpacity>

              <Text style={styles.valorAtributo}>{determinacao}</Text>

              <TouchableOpacity
                onPress={() => {
                  if (determinacao > 0) {
                    setDeterminacao(determinacao - 1);
                    setPontoAtributo(pontoAtributo + 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>-</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.atributo}>
            <Text style={styles.textoAtributo}>Mente:</Text>

            <View style={styles.controles}>
              <TouchableOpacity
                onPress={() => {
                  if (pontoAtributo > 0) {
                    setMente(mente + 1);
                    setPontoAtributo(pontoAtributo - 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>+</Text>
              </TouchableOpacity>

              <Text style={styles.valorAtributo}>{mente}</Text>

              <TouchableOpacity
                onPress={() => {
                  if (mente > 0) {
                    setMente(mente - 1);
                    setPontoAtributo(pontoAtributo + 1);
                  }
                }}
                style={styles.botao}
              >
                <Text style={styles.textoBotao}>-</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.card2}>
          <Text style={styles.tituloCard}>Aspectos Derivados</Text>

          <View style={styles.linhaDerivado}>
            <Text style={styles.textoDerivado}>Coragem</Text>
            <Text style={styles.valorDerivado}>{coragem}</Text>
          </View>

          <View style={styles.linhaDerivado}>
            <Text style={styles.textoDerivado}>Dor</Text>
            <Text style={styles.valorDerivado}>{dor}</Text>
          </View>

          <View style={styles.linhaDerivado}>
            <Text style={styles.textoDerivado}>Fôlego</Text>
            <Text style={styles.valorDerivado}>{folego}</Text>
          </View>

          <View style={styles.linhaDerivado}>
            <Text style={styles.textoDerivado}>Proteção</Text>
            <Text style={styles.valorDerivado}>{protecao}</Text>
          </View>

          <View style={styles.linhaDerivado}>
            <Text style={styles.textoDerivado}>Velocidade</Text>
            <Text style={styles.valorDerivado}>{velocidade}</Text>
          </View>

          <View style={styles.separador} />

          <Text style={styles.pontos}>Pontos disponíveis: {pontoAtributo}</Text>

          <TouchableOpacity
            style={styles.botaoSalvar}
            onPress={cadastrarFicha}
            activeOpacity={0.75}
          >
            <Text style={styles.textoSalvar}>Continuar →</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
