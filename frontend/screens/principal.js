
import React, { useState, useCallback } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

const styles = StyleSheet.create({
  geral: {
    flex: 1,
    backgroundColor: '#030b04',
  },

  barraSuperior: {
    width: '100%',
    minHeight: 65,
    backgroundColor: '#081d18',
    borderBottomWidth: 1,
    borderBottomColor: '#0d2e26',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  botoesAutenticacao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  botaoLogin: {
    backgroundColor: '#0d2e26',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    paddingVertical: 12,
    paddingHorizontal: 22,
  },

  textoBotao: {
    color: '#fffaf2',
    fontWeight: 'bold',
    fontSize: 15,
  },

  conteudo: {
    alignItems: 'center',
    padding: 20,
    paddingBottom: 40,
  },

  titulo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fffaf2',
    marginTop: 30,
    marginBottom: 35,
    textAlign: 'center',
  },

  botaoCriar: {
    backgroundColor: '#081d18',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 18,
    width: '80%',
    alignItems: 'center',
    marginBottom: 30,
  },

  listaFichas: {
    width: '100%',
    alignItems: 'center',
  },

  tituloSecao: {
    color: '#fffaf2',
    fontSize: 22,
    fontWeight: 'bold',
    width: '80%',
    marginBottom: 15,
  },

  ficha: {
    backgroundColor: '#081d18',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 18,
    width: '80%',
    marginBottom: 12,
  },

  nomeFicha: {
    color: '#fffaf2',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  identificacao: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    marginBottom: 15,
  },

  papelFicha: {
    color: '#a9c0b2',
    fontSize: 15,
  },

  atributos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  atributo: {
    backgroundColor: '#0d2e26',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 10,
    minWidth: 105,
    flexGrow: 1,
    alignItems: 'center',
  },

  nomeAtributo: {
    color: '#a9c0b2',
    fontSize: 13,
  },

  valorAtributo: {
    color: '#fffaf2',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },

  textoAbrir: {
    color: '#a9c0b2',
    fontSize: 13,
    marginTop: 15,
    textAlign: 'right',
  },

  mensagem: {
    color: '#a9c0b2',
    fontSize: 15,
    marginTop: 10,
    textAlign: 'center',
  },
});

const API_URL = 'http://localhost:3000';

export default function Principal({ navigation }) {
  const [usuario, setUsuario] = useState(null);
  const [fichas, setFichas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      async function carregarDados() {
        try {
          setCarregando(true);

          const usuarioSalvo = await AsyncStorage.getItem('usuarioLogado');

          if (!ativo) return;

          if (!usuarioSalvo) {
            setUsuario(null);
            setFichas([]);
            return;
          }

          const dadosUsuario = JSON.parse(usuarioSalvo);
          setUsuario(dadosUsuario);

          if (!dadosUsuario.id) {
            throw new Error('ID do usuário não encontrado.');
          }

          const resposta = await fetch(
            `${API_URL}/fichasUsuario/${dadosUsuario.id}`
          );

          const dados = await resposta.json();

          if (!resposta.ok || !dados.sucesso) {
            throw new Error(
              dados.mensagem || 'Erro ao buscar fichas.'
            );
          }

          if (ativo) {
            setFichas(dados.fichas ?? []);
          }

        } catch (erro) {
          console.log(erro);

          if (ativo) {
            setFichas([]);
            Alert.alert('Erro', erro.message);
          }

        } finally {
          if (ativo) {
            setCarregando(false);
          }
        }
      }

      carregarDados();

      return () => {
        ativo = false;
      };
    }, [])
  );

  async function sair() {
    try {
      await AsyncStorage.removeItem('usuarioLogado');

      setUsuario(null);
      setFichas([]);

      navigation.setParams({
        usuario: null,
        fichas: [],
      });

    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível encerrar a sessão.');
    }
  }

  function abrirFicha(fichaId) {
    navigation.navigate('fichaPronta', {
      fichaId,
    });
  }

  function mostrar(valor) {
    return valor ?? '-';
  }

  return (
    <View style={styles.geral}>

      {/* BARRA SUPERIOR */}
      <View style={styles.barraSuperior}>
        {usuario ? (
          <TouchableOpacity
            style={styles.botaoLogin}
            onPress={sair}
          >
            <Text style={styles.textoBotao}>Sair</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.botoesAutenticacao}>
            <TouchableOpacity
              style={styles.botaoLogin}
              onPress={() => navigation.navigate('login')}
            >
              <Text style={styles.textoBotao}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoLogin}
              onPress={() => navigation.navigate('Cadastro')}
            >
              <Text style={styles.textoBotao}>Cadastro</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.titulo}>
          Fichas Obscuras
        </Text>

        {carregando ? (
          <ActivityIndicator
            size="large"
            color="#a9c0b2"
          />
        ) : usuario ? (
          <>
            {/* CRIAR FICHA */}
            <TouchableOpacity
              style={styles.botaoCriar}
              onPress={() =>
                navigation.navigate('AtriAspe', {
                  usuarioId: usuario.id,
                })
              }
            >
              <Text style={styles.textoBotao}>
                Criar Ficha
              </Text>
            </TouchableOpacity>

            {/* LISTAGEM */}
            <View style={styles.listaFichas}>
              <Text style={styles.tituloSecao}>
                Minhas Fichas
              </Text>

              {fichas.length > 0 ? (
                fichas.map(ficha => (
                  <TouchableOpacity
                    key={ficha.id}
                    style={styles.ficha}
                    onPress={() => abrirFicha(ficha.id)}
                  >
                    <Text style={styles.nomeFicha}>
                      {ficha.nome || 'Sem nome'}
                    </Text>

                    <View style={styles.identificacao}>
                      <Text style={styles.papelFicha}>
                        Papel: {mostrar(ficha.papel)}
                      </Text>

                      <Text style={styles.papelFicha}>
                        Motivação: {mostrar(ficha.motivacao)}
                      </Text>
                    </View>

                    <View style={styles.atributos}>
                      {[
                        ['Carne', ficha.carne],
                        ['Força', ficha.forca],
                        ['Prontidão', ficha.prontidao],
                        ['Determinação', ficha.determinacao],
                        ['Mente', ficha.mente],
                      ].map(([nome, valor]) => (
                        <View
                          key={nome}
                          style={styles.atributo}
                        >
                          <Text style={styles.nomeAtributo}>
                            {nome}
                          </Text>

                          <Text style={styles.valorAtributo}>
                            {mostrar(valor)}
                          </Text>
                        </View>
                      ))}
                    </View>

                    <Text style={styles.textoAbrir}>
                      Clique para abrir a ficha
                    </Text>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.mensagem}>
                  Você ainda não possui fichas cadastradas.
                </Text>
              )}
            </View>
          </>
        ) : (
          <Text style={styles.mensagem}>
            Faça login para acessar suas fichas.
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

