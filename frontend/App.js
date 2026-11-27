import { useState, useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import StackNavigator from './navigation/StackNavigator';

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function verificarLogin() {
      try {
        const dados = await AsyncStorage.getItem('usuarioLogado');

        if (dados) {
          setUsuario(JSON.parse(dados));
        }
      } catch (erro) {
        console.log('Erro ao verificar login:', erro);
      } finally {
        setCarregando(false);
      }
    }

    verificarLogin();
  }, []);

  if (carregando) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#030b04',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color="#fffaf2" />
      </View>
    );
  }

  return <StackNavigator usuario={usuario} />;
}
