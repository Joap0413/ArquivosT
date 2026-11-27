
import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from 'react-native';

const CORES = {
  fundo: '#030b04',
  card: '#081d18',
  borda: '#285344',
  destaque: '#123527',
  texto: '#fffaf2',
  secundario: '#a9c0b2',
};

export default function SeletorEscuro({
  valor,
  opcoes,
  aoSelecionar,
  placeholder = 'Selecione uma opção',
}) {
  const [aberto, setAberto] = useState(false);

  const selecionada = opcoes.find(
    (opcao) => opcao.value === valor
  );

  return (
    <>
      <TouchableOpacity
        style={styles.seletor}
        onPress={() => setAberto(true)}
        activeOpacity={0.8}
      >
        <Text
          style={[
            styles.texto,
            !selecionada && styles.placeholder,
          ]}
          numberOfLines={1}
        >
          {selecionada?.label ?? placeholder}
        </Text>

        <Text style={styles.seta}>⌄</Text>
      </TouchableOpacity>

      <Modal
        visible={aberto}
        transparent
        animationType="fade"
        onRequestClose={() => setAberto(false)}
      >
        <View style={styles.fundoModal}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setAberto(false)}
          />

          <View style={styles.lista}>
            <Text style={styles.titulo}>
              {placeholder}
            </Text>

            <FlatList
              data={opcoes}
              keyExtractor={(item) => String(item.value)}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => {
                const ativo = item.value === valor;

                return (
                  <TouchableOpacity
                    style={[
                      styles.opcao,
                      ativo && styles.opcaoAtiva,
                    ]}
                    onPress={() => {
                      aoSelecionar(item.value);
                      setAberto(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.texto,
                        ativo && styles.textoAtivo,
                      ]}
                    >
                      {item.label}
                    </Text>

                    {ativo && (
                      <Text style={styles.marca}>✓</Text>
                    )}
                  </TouchableOpacity>
                );
              }}
            />

            <TouchableOpacity
              style={styles.cancelar}
              onPress={() => setAberto(false)}
            >
              <Text style={styles.textoCancelar}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  seletor: {
    height: 46,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: CORES.fundo,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 8,
  },
  texto: {
    color: CORES.texto,
    fontSize: 14,
  },
  placeholder: {
    color: CORES.secundario,
  },
  seta: {
    color: CORES.texto,
    fontSize: 22,
    marginLeft: 8,
  },
  fundoModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  lista: {
    width: '100%',
    maxWidth: 440,
    maxHeight: '80%',
    backgroundColor: CORES.card,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 12,
    padding: 14,
  },
  titulo: {
    color: CORES.secundario,
    fontSize: 12,
    marginBottom: 10,
  },
  opcao: {
    minHeight: 44,
    paddingHorizontal: 10,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 7,
    marginBottom: 4,
  },
  opcaoAtiva: {
    backgroundColor: CORES.destaque,
  },
  textoAtivo: {
    fontWeight: 'bold',
  },
  marca: {
    color: '#a8d5b6',
    fontSize: 18,
  },
  cancelar: {
    borderTopWidth: 1,
    borderTopColor: CORES.borda,
    paddingTop: 12,
    marginTop: 6,
    alignItems: 'center',
  },
  textoCancelar: {
    color: CORES.secundario,
    fontSize: 14,
  },
});
