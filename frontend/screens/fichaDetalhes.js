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
import SeletorEscuro from './SeletorEscuro';

const styles = StyleSheet.create({
  geral: {
    flex: 1,
    backgroundColor: '#030b04',
  },

  conteudo: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    paddingBottom: 18,
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },

  identificacao: {
    flex: 0.8,
    minWidth: 120,
    justifyContent: 'center',
  },

  titulo: {
    color: '#fffaf2',
    fontSize: 21,
    fontWeight: 'bold',
  },

  subtitulo: {
    color: '#a9c0b2',
    fontSize: 11,
    marginTop: 3,
  },

  camposCabecalho: {
    flex: 2,
    flexDirection: 'row',
    gap: 10,
  },

  campo: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#081d18',
    padding: 9,
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 9,
  },

  textoLabel: {
    color: '#fffaf2',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  entrada: {
    color: '#fffaf2',
    backgroundColor: '#030f0b',
    borderWidth: 1,
    borderColor: '#396b57',
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 7,
    fontSize: 13,
    height: 40,
  },

  cardsConhecimentos: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },

  cardConhecimentos: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#081d18',
    padding: 11,
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 10,
  },

  tituloCard: {
    color: '#fffaf2',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 3,
  },

  descricaoCard: {
    color: '#a9c0b2',
    fontSize: 11,
    marginBottom: 7,
  },

  contador: {
    color: '#d5e5d9',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  separador: {
    height: 1,
    backgroundColor: '#285344',
    marginBottom: 8,
  },

  listaOpcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 5,
  },

  atributo: {
    width: '48.5%',
    minHeight: 37,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 5,
    backgroundColor: '#030f0b',
    borderWidth: 1,
    borderColor: '#173b2d',
    borderRadius: 7,
  },

  atributoSelecionado: {
    backgroundColor: '#123527',
    borderColor: '#396b57',
  },

  atributoDesativado: {
    opacity: 0.4,
  },

  marcaSelecao: {
    color: '#a8d5b6',
    fontSize: 16,
    width: 23,
    fontWeight: 'bold',
  },

  textoAtributo: {
    color: '#fffaf2',
    fontSize: 11,
    flex: 1,
  },

  textoAtributoDesativado: {
    color: '#a9c0b2',
  },

  textoJaEscolhido: {
    color: '#a9c0b2',
    fontSize: 9,
  },

  rodape: {
    marginTop: 10,
    alignItems: 'flex-end',
  },

  botao: {
    backgroundColor: '#123527',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#396b57',
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 160,
  },

  textoBotao: {
    color: '#fffaf2',
    fontSize: 13,
    fontWeight: 'bold',
  },
});

const conhecimentosPorPapel = {
  Age: ['duelo', 'engenhosidade', 'esforco', 'mundo', 'rastro', 'reflexos'],
  Comanda: ['duelo', 'emocional', 'esforco', 'mistico', 'mundo', 'social'],
  Cuida: ['emocional', 'esforco', 'mistico', 'mundo', 'saber', 'social'],
  Produz: ['engenhosidade', 'esforco', 'mistico', 'mundo', 'rastro', 'saber'],
  Protege: ['duelo', 'esforco', 'mundo', 'rastro', 'reflexos', 'saber'],
  Resolve: ['duelo', 'emocional', 'esforco', 'reflexos', 'saber', 'social'],
  Sabe: ['duelo', 'engenhosidade', 'mistico', 'mundo', 'rastro', 'saber'],
};

const listaConhecimentos = [
  { chave: 'duelo', nome: 'Duelo' },
  { chave: 'emocional', nome: 'Emocional' },
  { chave: 'engenhosidade', nome: 'Engenhosidade' },
  { chave: 'esforco', nome: 'Esforço' },
  { chave: 'mistico', nome: 'Místico' },
  { chave: 'mundo', nome: 'Mundo' },
  { chave: 'rastro', nome: 'Rastro' },
  { chave: 'reflexos', nome: 'Reflexos' },
  { chave: 'saber', nome: 'Saber' },
  { chave: 'social', nome: 'Social' },
];

export default function App({ route, navigation }) {
  const fichaId = route?.params?.fichaId;
  const papel = route?.params?.papel;
  const mente = Number(route?.params?.mente ?? 0);

  const [nome, setNome] = useState('');
  const [motivacao, setMotivacao] = useState('');

  const [escolhidosPapel, setEscolhidosPapel] = useState([]);
  const [escolhidosAdicionais, setEscolhidosAdicionais] = useState([]);

  const conhecimentosPermitidos = conhecimentosPorPapel[papel] ?? [];
  const limiteAdicionais = Math.floor(mente / 2);

  const conhecimentosDisponiveis = listaConhecimentos.filter(
    (item) =>
      !escolhidosPapel.includes(item.chave) &&
      !escolhidosAdicionais.includes(item.chave)
  );

  function alternarConhecimentoPapel(chave) {
    setEscolhidosPapel((atual) => {
      if (atual.includes(chave)) {
        return atual.filter((item) => item !== chave);
      }

      if (atual.length >= 3) {
        Alert.alert(
          'Limite atingido',
          'Escolha no máximo 3 conhecimentos do papel.'
        );
        return atual;
      }

      return [...atual, chave];
    });
  }

  function alternarConhecimentoAdicional(chave) {
    setEscolhidosAdicionais((atual) => {
      if (atual.includes(chave)) {
        return atual.filter((item) => item !== chave);
      }

      if (atual.length >= limiteAdicionais) {
        Alert.alert(
          'Limite atingido',
          `Você pode escolher até ${limiteAdicionais} conhecimentos adicionais.`
        );
        return atual;
      }
      
      if (escolhidosPapel.includes(chave)) {
        return atual;
      }

      return [...atual, chave];
    });
  }

  async function salvarFicha() {
    if (!fichaId) {
      Alert.alert('Erro', 'Não foi possível identificar a ficha.');
      return;
    }

    if (!papel || !conhecimentosPorPapel[papel]) {
      Alert.alert(
        'Erro',
        'O papel não foi recebido. Verifique os parâmetros da navegação.'
      );
      return;
    }

    if (!Number.isFinite(mente) || mente < 0) {
      Alert.alert('Erro', 'O valor de Mente é inválido.');
      return;
    }

    if (limiteAdicionais > 10 - 3) {
      Alert.alert(
        'Erro',
        'O limite de conhecimentos adicionais é maior que a quantidade disponível.'
      );
      return;
    }

    if (!nome.trim()) {
      Alert.alert('Atenção', 'Digite o nome da ficha.');
      return;
    }

    if (!motivacao) {
      Alert.alert('Atenção', 'Selecione uma motivação.');
      return;
    }

    if (escolhidosPapel.length !== 3) {
      Alert.alert(
        'Conhecimentos incompletos',
        'Escolha exatamente 3 conhecimentos do papel.'
      );
      return;
    }

    if (escolhidosAdicionais.length !== limiteAdicionais) {
      Alert.alert(
        'Conhecimentos incompletos',
        `Escolha exatamente ${limiteAdicionais} conhecimentos adicionais.`
      );
      return;
    }

    const todosEscolhidos = [...escolhidosPapel, ...escolhidosAdicionais];

    const conhecimentos = Object.fromEntries(
      listaConhecimentos.map((item) => [
        item.chave,
        todosEscolhidos.includes(item.chave),
      ])
    );

    try {
      const resposta = await fetch('http://localhost:3000/salvarFicha', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fichaId,
          nome: nome.trim(),
          motivacao,
          conhecimentos,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Não foi possível salvar a ficha.');
      }

      navigation.navigate('Habilidades', {
        fichaId,
        papel,
      });

      Alert.alert('Sucesso', dados.mensagem || 'Ficha salva com sucesso.');
    } catch (erro) {
      Alert.alert('Erro', erro.message || 'Falha ao salvar a ficha.');
    }
  }

  return (
    <ScrollView
      style={styles.geral}
      contentContainerStyle={styles.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.cabecalho}>

        <View style={styles.camposCabecalho}>
          <View style={styles.campo}>
            <Text style={styles.textoLabel}>Nome</Text>

            <TextInput
              style={styles.entrada}
              value={nome}
              onChangeText={setNome}
              placeholder="Nome da ficha..."
              placeholderTextColor="#82998b"
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.textoLabel}>Motivação</Text>

            <SeletorEscuro
              valor={motivacao}
              aoSelecionar={setMotivacao}
              placeholder="Selecione uma motivação"
              opcoes={[
                { label: 'Alcançar o Ideal', value: 'Ideal' },
                { label: 'Encontrar Aquilo', value: 'Encontrar' },
                { label: 'Retribuir', value: 'Retribuir' },
                { label: 'Salvar Aquilo', value: 'Salvar' },
                { label: 'Seguir as Regras', value: 'Regras' },
                { label: 'Se Redimir', value: 'Redimir' },
              ]}
            />
          </View>
        </View>
      </View>

      <View style={styles.cardsConhecimentos}>
        <View style={styles.cardConhecimentos}>
          <Text style={styles.tituloCard}>Conhecimentos do Papel</Text>

          <Text style={styles.descricaoCard}>
            Papel: Quem {papel ?? 'não informado'}
          </Text>

          <Text style={styles.contador}>
            Escolha exatamente 3 ({escolhidosPapel.length}/3)
          </Text>

          <View style={styles.separador} />

          <View style={styles.listaOpcoes}>
            {listaConhecimentos
              .filter((item) => conhecimentosPermitidos.includes(item.chave))
              .map((item) => {
                const selecionado = escolhidosPapel.includes(item.chave);

                return (
                  <TouchableOpacity
                    key={item.chave}
                    style={[
                      styles.atributo,
                      selecionado && styles.atributoSelecionado,
                    ]}
                    onPress={() => alternarConhecimentoPapel(item.chave)}
                  >
                    <Text style={styles.marcaSelecao}>
                      {selecionado ? '☑' : '☐'}
                    </Text>

                    <Text style={styles.textoAtributo}>{item.nome}</Text>
                  </TouchableOpacity>
                );
              })}
          </View>
        </View>

        <View style={styles.cardConhecimentos}>
          <Text style={styles.tituloCard}>Conhecimentos Adicionais</Text>

          <Text style={styles.contador}>
            Escolha {limiteAdicionais} ({escolhidosAdicionais.length}/
            {limiteAdicionais})
          </Text>

          <View style={styles.separador} />

          <View style={styles.listaOpcoes}>
            {listaConhecimentos.map((item) => {
              const selecionadoPapel = escolhidosPapel.includes(item.chave);

              const selecionadoAdicional = escolhidosAdicionais.includes(
                item.chave
              );

              return (
                <TouchableOpacity
                  key={item.chave}
                  style={[
                    styles.atributo,
                    selecionadoAdicional && styles.atributoSelecionado,
                    selecionadoPapel && styles.atributoDesativado,
                  ]}
                  disabled={selecionadoPapel}
                  onPress={() => alternarConhecimentoAdicional(item.chave)}
                >
                  <Text
                    style={[
                      styles.marcaSelecao,
                      selecionadoPapel && styles.textoAtributoDesativado,
                    ]}
                  >
                    {selecionadoAdicional ? '☑' : selecionadoPapel ? '—' : '☐'}
                  </Text>

                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        styles.textoAtributo,
                        selecionadoPapel && styles.textoAtributoDesativado,
                      ]}
                    >
                      {item.nome}
                    </Text>

                    {selecionadoPapel && (
                      <Text style={styles.textoJaEscolhido}>
                        Já escolhido na classe
                      </Text>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>

      <View style={styles.rodape}>
        <TouchableOpacity style={styles.botao} onPress={salvarFicha}>
          <Text style={styles.textoBotao}>Continuar →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
