import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  SafeAreaView,
  Alert,
  StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function App() {
  const [titulo, setTitulo] = useState('');
  const [sinopse, setSinopse] = useState('');
  const [genero, setGenero] = useState('Ação');
  const [ano, setAno] = useState('');
  const [filmes, setFilmes] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  const generosDisponiveis = ['Ação', 'Comédia', 'Drama', 'Terror', 'Ficção', 'Romance'];

  const limparCampos = () => {
    setTitulo('');
    setSinopse('');
    setGenero('Ação');
    setAno('');
    setEditandoId(null);
  };

  const salvarFilme = () => {
    if (!titulo || !sinopse || !genero || !ano) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    const novoFilme = {
      id: editandoId || Date.now().toString(),
      titulo,
      sinopse,
      genero,
      ano,
    };

    if (editandoId) {
      setFilmes(filmes.map(f => (f.id === editandoId ? novoFilme : f)));
    } else {
      setFilmes([...filmes, novoFilme]);
    }

    limparCampos();
  };

  const editarFilme = (item) => {
    setTitulo(item.titulo);
    setSinopse(item.sinopse);
    setGenero(item.genero);
    setAno(item.ano.toString());
    setEditandoId(item.id);
  };

  const excluirFilme = (id) => {
    const novosFilmes = filmes.filter(f => f.id !== id);
    setFilmes(novosFilmes);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}> 🎬 Cadastro de Filmes</Text>

      <TextInput
        style={styles.input}
        placeholder="Título do Filme"
        value={titulo}
        onChangeText={setTitulo}
      />
      <TextInput
        style={styles.input}
        placeholder="Sinopse"
        value={sinopse}
        onChangeText={setSinopse}
      />
      <Picker
        selectedValue={genero}
        style={styles.input}
        onValueChange={(itemValue) => setGenero(itemValue)}
      >
        {generosDisponiveis.map((gen, idx) => (
          <Picker.Item key={idx} label={gen} value={gen} />
        ))}
      </Picker>
      <TextInput
        style={styles.input}
        placeholder="Ano de Lançamento"
        value={ano}
        onChangeText={setAno}
        keyboardType="numeric"
      />

      <Button
        title={editandoId ? 'Salvar Alterações' : 'Cadastrar Filme'}
        onPress={salvarFilme}
        color={editandoId ? 'green' : 'black'}
      />

      <Text style={styles.subtitulo}>🎞️ Lista de Filmes:</Text>

      <FlatList
        data={filmes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTexto}>🎥 Título: {item.titulo}</Text>
            <Text style={styles.itemSubtexto}>📝 Sinopse: {item.sinopse}</Text>
            <Text style={styles.itemSubtexto}>🎭 Gênero: {item.genero}</Text>
            <Text style={styles.itemSubtexto}>📅 Ano: {item.ano}</Text>

            <View style={styles.botoes}>
              <View style={{ flex: 1, marginRight: 5 }}>
                <Button title="Editar" onPress={() => editarFilme(item)} color="orange" />
              </View>
              <View style={{ flex: 1 }}>
                <Button title="Excluir" onPress={() => excluirFilme(item.id)} color="red" />
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhum filme cadastrado ainda.</Text>}
      />
    </SafeAreaView>
  );
}

//ESTILOS INTERNOS
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f1f5f9',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#1e293b',
  },
  input: {
  width: '90%',            
  alignSelf: 'center',      
  backgroundColor: '#fff',
  padding: 10,
  borderRadius: 8,
  marginBottom: 12,        
  fontSize: 15,
  borderWidth: 1,
  borderColor: '#cbd5e1',
},

  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#334155',
  },
  item: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  itemSubtexto: {
    fontSize: 14,
    color: '#475569',
    marginTop: 4,
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  vazio: {
    textAlign: 'center',
    marginTop: 20,
    color: '#64748b',
    fontStyle: 'italic',
  },
});