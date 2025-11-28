import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';

export default function Cadastro() {
  const navigation = useNavigation<any>();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [foto, setFoto] = useState<string | null>(null);

  const tirarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Permissão negada!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  const irParaPerfil = () => {
    if (!nome || !email || !foto) {
      alert('Preencha tudo antes de continuar');
      return;
    }

    navigation.navigate('Perfil', { nome, email, foto });
  };

  return (
    <View style={styles.container}>

      <Text style={styles.header}>Cadastro do Usuário</Text>

      <TextInput
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
        placeholderTextColor="#999"
      />

      <TextInput
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        placeholderTextColor="#999"
      />

      <TouchableOpacity style={styles.btnCamera} onPress={tirarFoto}>
        <Text style={styles.btnCameraText}>📷 Tirar Foto</Text>
      </TouchableOpacity>

      {foto && (
        <Image source={{ uri: foto }} style={styles.image} />
      )}

      <TouchableOpacity style={styles.btnPerfil} onPress={irParaPerfil}>
        <Text style={styles.btnPerfilText}>Ver Perfil →</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2f7',
    padding: 25,
    alignItems: 'center'
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#2c3e50'
  },
  input: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 12,
    marginVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dce1e6'
  },
  btnCamera: {
    backgroundColor: '#2980b9',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    width: '100%',
    alignItems: 'center'
  },
  btnCameraText: {
    color: '#fff',
    fontSize: 16
  },
  image: {
    width: 220,
    height: 220,
    borderRadius: 15,
    marginVertical: 20,
    borderWidth: 3,
    borderColor: '#2980b9'
  },
  btnPerfil: {
    backgroundColor: '#1abc9c',
    padding: 12,
    width: '100%',
    borderRadius: 10,
    alignItems: 'center'
  },
  btnPerfilText: {
    color: '#fff',
    fontSize: 18
  }
});
