import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AtriAspe from '../screens/AtriAspe';
import Cadastro from '../screens/cadastro';
import Login from '../screens/login';
import Principal from '../screens/principal';
import Ficha2 from '../screens/Ficha2';
import FichaDetalhes from '../screens/fichaDetalhes';
import Habilidades from '../screens/Habilidades';
import fichaPronta from '../screens/fichaPronta';

const Stack = createNativeStackNavigator();

export default function StackNavigator({ usuario }) {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={usuario ? 'principal' : 'login'}>
        <Stack.Screen
          name="principal"
          component={Principal}
          initialParams={{ usuario }}
        />

        <Stack.Screen name="Cadastro" component={Cadastro} />

        <Stack.Screen name="login" component={Login} />

        <Stack.Screen name="AtriAspe" component={AtriAspe} />

        <Stack.Screen name="Ficha2" component={Ficha2} />

        <Stack.Screen name="fichaDetalhes" component={FichaDetalhes} />

        <Stack.Screen name="Habilidades" component={Habilidades} />

        <Stack.Screen name="fichaPronta" component={fichaPronta} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
