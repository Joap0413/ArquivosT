import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useState } from 'react';

const estilos = StyleSheet.create({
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
    alignItems: 'stretch',
    gap: 12,
    marginBottom: 12,
  },

  identificacao: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#081d18',
    padding: 12,
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 10,
  },

  tituloPrincipal: {
    color: '#fffaf2',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  subtitulo: {
    color: '#a9c0b2',
    fontSize: 12,
  },

  habilidadeInicial: {
    flex: 1.2,
    justifyContent: 'center',
    backgroundColor: '#081d18',
    padding: 12,
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 10,
  },

  textoLabel: {
    color: '#a9c0b2',
    fontSize: 11,
    marginBottom: 5,
  },

  nomeInicial: {
    color: '#fffaf2',
    fontSize: 16,
    fontWeight: 'bold',
  },

  observacao: {
    color: '#a9c0b2',
    fontSize: 10,
    marginTop: 5,
  },

  cards: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },

  card: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#081d18',
    padding: 12,
    borderWidth: 1,
    borderColor: '#285344',
    borderRadius: 10,
  },

  tituloCard: {
    color: '#fffaf2',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  descricao: {
    color: '#a9c0b2',
    fontSize: 11,
    marginBottom: 9,
  },

  separador: {
    height: 1,
    backgroundColor: '#285344',
    marginBottom: 9,
  },

  listaOpcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 6,
  },

  opcao: {
    width: '48.5%',
    minHeight: 100,
    justifyContent: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 10,
    backgroundColor: '#030f0b',
    borderWidth: 1,
    borderColor: '#173b2d',
    borderRadius: 8,
  },

  selecionada: {
    backgroundColor: '#123527',
    borderColor: '#6b9d7e',
  },

  nomeOpcao: {
    color: '#fffaf2',
    fontSize: 12,
    fontWeight: 'bold',
  },

  categoria: {
    color: '#a9c0b2',
    fontSize: 10,
    marginTop: 4,
  },

  indicador: {
    color: '#a8d5b6',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 4,
  },

  rodape: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },

  botao: {
    backgroundColor: '#123527',
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: '#396b57',
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 190,
  },

  textoBotao: {
    color: '#fffaf2',
    fontSize: 13,
    fontWeight: 'bold',
  },

  descricaoOpcao: {
    color: '#a9c0b2',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 6,
  },
});

const habilidadesPorPapel = {
  Age: {
    inicial: {
      nome: 'Voracidade (Efeito Passivo)',
      descricao:
        'Na primeira vez na cena de Combate em que você causar dano, dobre sua Dor.',
    },
    unicas: [
      {
        nome: 'Ataque em Dupla (5 PA)',
        descricao:
          'Escolha uma Persona adjacente. Você e ela realizam uma Ação de Cena “Atacar” em conjunto contra o mesmo alvo (a Persona escolhida não gasta PA). Se a Proteção do alvo estiver zerada, PE é causado automaticamente. Caso ainda precise reduzi-la, ambas fazem Testes de Combate separadas, mas causam PE juntas se reduzir a Proteção a 0.',
      },
      {
        nome: 'Estocada (2 PA)',
        descricao:
          'Você realiza a Ação de Cena “Mover” (se movimentando ao menos 1 Casa), e realiza a Ação de Cena “Atacar”, sem gastar PA para tal. Se reduzir a Proteção do alvo a 0, cause PE extra igual ao número de Casas avançadas.',
      },
      {
        nome: 'Sede de Sangue (Efeito Passivo)',
        descricao:
          'Quando você eliminar um alvo, recupere uma quantidade de PE igual ao dano sofrido pelo alvo no ataque que o derrotou.',
      },
    ],
  },

  Comanda: {
    inicial: {
      nome: 'Companhia',
      descricao:
        'Adquira uma Companhia, conforme as regras de criação de Companhias.',
    },
    unicas: [
      {
        nome: 'Lamber Feridas',
        descricao:
          'Recupere PE da sua Companhia em quantidade igual à metade da sua Determinação. Pode ser utilizada entre Cenas de Descanso um número de vezes igual ao seu Fôlego + 1.',
      },
      {
        nome: 'Passeio',
        descricao:
          'Ao final de uma Cena de Jogo, realize um teste de Social para interagir com sua Companhia. Se tiver sucesso, receba 1 ponto de Coragem.',
      },
      {
        nome: 'Pega!',
        descricao:
          'Escolha um alvo em distância 3 e realize um teste de Duelo. Se tiver sucesso, reduza a Proteção dele em 1d4 e cause essa mesma quantidade de Estresse à sua Companhia.',
      },
    ],
  },

  Cuida: {
    inicial: {
      nome: 'Ajudar os Necessitados (2 PA)',
      descricao:
        'Recupera uma quantidade de PE, igual à metade do seu atributo Mente, de um alvo adjacente, ou a divide entre dois alvos adjacentes. Essa habilidade pode ser realizada um número de vezes entre Cenas de Descanso igual ao seu Fôlego  + 1.',
    },
    unicas: [
      {
        nome: 'Abrir Feridas (Efeito Passivo)',
        descricao:
          'Após causar dano com um ataque, você pode gastar 2 PA para causar dano extra igual ao valor total que curou de outras Personas com suas Habilidades desse Papel nessa Cena. Essa Habilidade só pode ser realizada uma vez por Cena.',
      },
      {
        nome: 'Bálsamo (1 PA)',
        descricao:
          'Remove uma Mazela de si própria, ou de uma Persona adjacente, à exceção da Mazela “No Escuro”.',
      },
      {
        nome: 'Última Esperança (4 PA)',
        descricao:
          'Ao utilizar essa Habilidade você e todas as Personas aliadas curam PE igual a Mente de quem usou essa Habilidade. No começo dos seus próximos 2 turnos, esse efeito é reproduzido novamente, sem gasto de PA. Essa Habilidade só pode ser realizada uma vez entre Cenas de Descanso.',
      },
    ],
  },

  Produz: {
    inicial: {
      nome: 'Gambiarra',
      descricao:
        'Gaste 3 PA para aplicar uma modificação em um Equipamento Carregado a distância 1, seu ou de um aliado. A modificação não pode ter custo de fabricação maior que 2 e não consome materiais. Ao final da Cena, ela termina e o equipamento acumula 2 PE. Três usos por Partida.',
    },
    unicas: [
      {
        nome: 'Economia de Materiais',
        descricao:
          'Reduza em 1 o custo de fabricação de um tipo de equipamento ou Modificação, até o mínimo de 1. Pode ser adquirida mais de uma vez.',
      },
      {
        nome: 'Forja de Guerra',
        descricao:
          'Permite realizar a Ação de Cena Fabricar mesmo em momentos de alta tensão, como combates e perseguições.',
      },
      {
        nome: 'Forja Viva',
        descricao:
          'Você não precisa mais de um Kit de Ferramentas para utilizar a Ação de Cena Fabricar.',
      },
    ],
  },

  Protege: {
    inicial: {
      nome: 'Escudo Humano',
      descricao:
        'Sempre que uma Persona atrás de você na fila sofrer PE proveniente de Testes de Combate, reduza esse dano em uma quantidade igual à metade da sua Carne. Não funciona enquanto estiver com a Mazela No Chão.',
    },
    unicas: [
      {
        nome: 'Aríete',
        descricao:
          'Gaste 5 PA, reduza sua Proteção a 0 e realize um Teste de Combate contra um alvo em distância 2. Se reduzir a Proteção do alvo à metade do total ou menos, reduza-a novamente até 0.',
      },
      {
        nome: 'Armadura de Espinhos',
        descricao:
          'Sempre que sofrer dano de um ataque corpo a corpo adversário, cause dano ao adversário igual à metade da sua Carne.',
      },
      {
        nome: 'Repartir a Dor',
        descricao:
          'Quando um aliado atrás de você na fila sofrer dano, você pode reduzir esse dano pela metade. Se fizer isso, recebe a mesma quantidade de PE.',
      },
    ],
  },

  Resolve: {
    inicial: {
      nome: 'Dar uma Mãozinha',
      descricao:
        'Quando uma Persona falhar em um Teste, sofra 2 PE e gaste 1 PA para rolar 1d6. Com resultado 5 ou 6, a falha se torna sucesso. Usos iguais ao seu Fôlego.',
    },
    unicas: [
      {
        nome: 'Instrução Decisiva',
        descricao:
          'Gaste 3 PA e escolha uma Persona aliada. Ela pode realizar imediatamente uma Ação de Cena ou Habilidade de custo até 4 PA, sem gastar seus próprios PA.',
      },
      {
        nome: 'Pegar Emprestado',
        descricao:
          'No começo de uma Partida de Jogo, escolha uma Habilidade de um aliado. Você pode utilizá-la como se fosse sua até o final da Partida.',
      },
      {
        nome: 'Recuperar os Ânimos',
        descricao:
          'Quando um aliado em distância 3 alcançar o limite máximo de Estresse em uma região, gaste 1 PA para recuperar PE naquela região igual à metade da sua Determinação. Uma vez por Cena de Jogo em cada aliado.',
      },
    ],
  },

  Sabe: {
    inicial: {
      nome: 'Repertório de Conhecimento',
      descricao:
        'Após você ou um aliado realizar um teste, gaste 1 PA para adicionar metade da sua Mente ao resultado de um dado rolado. Usos entre Cenas de Descanso iguais ao seu Fôlego + 1.',
    },
    unicas: [
      {
        nome: 'Feedback Defensivo',
        descricao:
          'Gaste 2 PA, escolha um aliado e realize um teste de Duelo. Se tiver sucesso, aumente a Proteção máxima dele em metade da sua Mente até o final da Cena. Apenas uma Persona pode usar esta habilidade por Cena de Jogo.',
      },
      {
        nome: 'Plano de Contingência',
        descricao:
          'Antes de você ou um aliado realizar um Teste, reduza sua dificuldade. Receba PE igual à dificuldade original: 2 PE para dificuldade Regular ou 4 PE para dificuldade Aumentada.',
      },
      {
        nome: 'Ponto Fraco',
        descricao:
          'Gaste 4 PA e escolha um alvo em distância 4 para disputar um teste de Duelo. Se vencer, o alvo recebe uma das seguintes Mazelas: Carne Fraca, Lentidão, Náusea ou No Chão.',
      },
    ],
  },
};

const habilidadesGerais = [
  {
    nome: 'Aprender com a Prática (Efeito Passivo)',
    descricao:
      'Ao adquirir essa Habilidade, obtenha uma Habilidade de uma Persona que tenha feito parte do seu grupo na última Missão.',
  },
  {
    nome: 'Aprimoramento de Estresse (Efeito Passivo)',
    descricao:
      'Aumente seu limite máximo de Estresse em +4. Essa habilidade pode ser obtida até um total de 5 vezes por Persona.',
  },
  {
    nome: 'Aumento de Atributo (Efeito Passivo)',
    descricao:
      'Ganhe 3 pontos para distribuir entre os seus Atributos. Essa habilidade pode ser obtida mais de uma vez (sem ultrapassar o limite de 10 pontos).',
  },
  {
    nome: 'Cão Velho (Efeito Passivo)',
    descricao:
      'Você adquire imunidade a uma das seguintes Mazelas: Carne Fraca, Lentidão, Náusea ou Sem Fôlego. Essa habilidade pode ser obtida mais de uma vez.',
  },
  {
    nome: 'Peso Pesado (Efeito Passivo',
    descricao:
      'Ao causar PE com um ataque corpo a corpo (mediante Coesão Narrativa) em uma Ação de Cena “Atacar”, você adiciona metade da sua Carne à rolagem de dano.',
  },
  {
    nome: 'Sabe-tudo (Efeito Passivo)',
    descricao:
      'Ao adquirir essa habilidade, escolha um Conhecimento. Você adquire especialidade nele. Caso já tenha especialidade, seus Testes do Conhecimento escolhido recebem um bônus de +1 (além do normal). Essa habilidade pode ser escolhida, para um mesmo conhecimento, até 3 vezes.',
  },
];

export default function Habilidades({ route, navigation }) {
  const fichaId = route?.params?.fichaId;
  const papel = route?.params?.papel;

  const dadosPapel = habilidadesPorPapel[papel];

  const [habilidadeEscolhida, setHabilidadeEscolhida] = useState(null);

  async function salvarHabilidades() {
    if (!fichaId) {
      Alert.alert('Erro', 'Não foi possível identificar a ficha.');
      return;
    }

    if (!dadosPapel) {
      Alert.alert('Erro', 'Papel não identificado ou inválido.');
      return;
    }

    if (!habilidadeEscolhida) {
      Alert.alert('Atenção', 'Escolha uma habilidade única ou geral.');
      return;
    }

    const habilidadeUnica = dadosPapel.unicas.find(
      (habilidade) => habilidade.nome === habilidadeEscolhida
    );

    const habilidadeGeral = habilidadesGerais.find(
      (habilidade) => habilidade.nome === habilidadeEscolhida
    );

    const habilidadeAdicional = habilidadeUnica || habilidadeGeral;

    if (!habilidadeAdicional) {
      Alert.alert('Erro', 'Habilidade selecionada não encontrada.');
      return;
    }
    function identificarCusto(nome) {
      const resultado = nome.match(/\((\d+)\s*PA\)/i);

      return resultado ? Number(resultado[1]) : null;
    }

    const habilidades = [
      {
        nome: dadosPapel.inicial.nome,
        descricao: dadosPapel.inicial.descricao,
        custo: identificarCusto(dadosPapel.inicial.nome),
        papel: papel,
      },
      {
        nome: habilidadeAdicional.nome,
        descricao: habilidadeAdicional.descricao,
        custo: identificarCusto(habilidadeAdicional.nome),
        papel: habilidadeUnica ? papel : null,
      },
    ];

    try {
      const resposta = await fetch('http://localhost:3000/salvarHabilidades', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fichaId,
          habilidades,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          dados.mensagem || 'Não foi possível salvar as habilidades.'
        );
      }

      Alert.alert(
        'Sucesso',
        dados.mensagem || 'Habilidades registradas com sucesso.',
        [
          {
            text: 'Continuar',
          },
        ]
      );
    } catch (erro) {
      Alert.alert('Erro', erro.message || 'Falha ao registrar as habilidades.');
    }
  }

  if (!dadosPapel) {
    return (
      <View style={[estilos.geral, estilos.container]}>
        <Text style={estilos.titulo}>
          Não foi possível identificar o papel da ficha.
        </Text>
      </View>
    );
  }

  function renderizarOpcao(habilidade) {
    const selecionada = habilidadeEscolhida === habilidade.nome;

    return (
      <TouchableOpacity
        key={habilidade.nome}
        style={[estilos.opcao, selecionada && estilos.selecionada]}
        onPress={() => setHabilidadeEscolhida(habilidade.nome)}
        accessibilityRole="radio"
        accessibilityState={{ selected: selecionada }}
      >
        <Text style={estilos.nomeOpcao}>{habilidade.nome}</Text>

        <Text style={estilos.descricaoOpcao}>{habilidade.descricao}</Text>

        {selecionada && (
          <Text style={estilos.indicador}>Habilidade selecionada</Text>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <ScrollView style={estilos.geral} contentContainerStyle={estilos.conteudo}>
      <View style={estilos.cabecalho}>
        <View style={estilos.identificacao}>
          <Text style={estilos.tituloPrincipal}>Habilidades</Text>

          <Text style={estilos.subtitulo}>Papel: Quem {papel}</Text>
        </View>

        <View style={estilos.habilidadeInicial}>
          <Text style={estilos.textoLabel}>Habilidade Inicial</Text>

          <Text style={estilos.nomeInicial}>{dadosPapel.inicial.nome}</Text>
          <Text style={estilos.descricaoOpcao}>
            {dadosPapel.inicial.descricao}
          </Text>
        </View>
      </View>

      <View style={estilos.cards}>
        <View style={estilos.card}>
          <Text style={estilos.tituloCard}>Habilidades Únicas</Text>

          <View style={estilos.separador} />

          <View style={estilos.listaOpcoes}>
            {dadosPapel.unicas.map((habilidade) =>
              renderizarOpcao(habilidade, 'Única')
            )}
          </View>
        </View>

        <View style={estilos.card}>
          <Text style={estilos.tituloCard}>Habilidades Gerais</Text>

          <View style={estilos.separador} />

          <View style={estilos.listaOpcoes}>
            {habilidadesGerais.map((habilidade) =>
              renderizarOpcao(habilidade, 'Geral')
            )}
          </View>
        </View>
      </View>

      <View style={estilos.rodape}>
        <TouchableOpacity
          style={estilos.botao}
          onPress={() => {
            salvarHabilidades;
            navigation.navigate('principal');
          }}
        >
          <Text style={estilos.textoBotao}>Finalizar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
