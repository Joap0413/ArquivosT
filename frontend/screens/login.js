import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

const styles = StyleSheet.create({
  geral: {
    flex: 1,
    backgroundColor: '#030b04',
    justifyContent: 'center',
    alignItems: 'center',
  },

  conteudo: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    width: '90%',
    maxWidth: 500,
    backgroundColor: '#081d18',
    borderWidth: 1,
    borderColor: '#0d2e26',
    borderRadius: 8,
    padding: 24,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fffaf2',
    textAlign: 'center',
    marginBottom: 25,
  },

  label: {
    color: '#a9c0b2',
    fontSize: 15,
    marginBottom: 7,
    marginTop: 12,
  },

  input: {
    width: '100%',
    backgroundColor: '#030b04',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 13,
    color: '#fffaf2',
    fontSize: 16,
  },

  botao: {
    backgroundColor: '#0d2e26',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 15,
    marginTop: 20,
    alignItems: 'center',
  },

  botaoSecundario: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 5,
    padding: 15,
    marginTop: 12,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fffaf2',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default function Login({ navigation }) {
  const [nick, setNick] = useState('');
  const [senha, setSenha] = useState('');

  async function fazerLogin() {
    if (!nick.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha o apelido e a senha.');
      return;
    }

    try {
      const resposta = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nick: nick.trim(),
          senha,
        }),
      });

      const dados = await resposta.json();

      console.log('Resposta do login:', dados);

      if (!resposta.ok || !dados.sucesso) {
        Alert.alert('Erro', dados.mensagem || 'Apelido ou senha incorretos.');
        return;
      }

      await AsyncStorage.setItem(
        'usuarioLogado',
        JSON.stringify(dados.usuario)
      );

      navigation.replace('principal', {
        usuario: dados.usuario,
      });
    } catch (erro) {
      console.error('Erro ao fazer login:', erro);

      Alert.alert('Erro', 'Não foi possível concluir o login.');
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.geral}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.titulo}>Login</Text>

          <Text style={styles.label}>Apelido</Text>

          <TextInput
            style={styles.input}
            placeholder="Digite seu apelido"
            placeholderTextColor="#71877a"
            value={nick}
            onChangeText={setNick}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Senha</Text>

          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="#71877a"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          <TouchableOpacity style={styles.botao} onPress={fazerLogin}>
            <Text style={styles.textoBotao}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={() => navigation.navigate('Cadastro')}
          >
            <Text style={styles.textoBotao}>Criar conta</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
