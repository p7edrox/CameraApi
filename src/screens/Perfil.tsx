import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function Perfil() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const { nome, email, foto } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seu Perfil</Text>

      <Image source={{ uri: foto }} style={styles.image} />

      <View style={styles.infoBox}>
        <Text style={styles.label}>Nome</Text>
        <Text style={styles.value}>{nome}</Text>

        <Text style={styles.label}>E-mail</Text>
        <Text style={styles.value}>{email}</Text>
      </View>

      <TouchableOpacity style={styles.btnVoltar} onPress={() => navigation.goBack()}>
        <Text style={styles.btnVoltarText}>← Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f5fb',
    alignItems: 'center',
    padding: 25
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#34495e',
    marginBottom: 20
  },
  image: {
    width: 230,
    height: 230,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#1abc9c',
    marginBottom: 25
  },
  infoBox: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#d0d7df'
  },
  label: {
    color: '#7f8c8d',
    fontSize: 14,
    marginTop: 10
  },
  value: {
    color: '#2c3e50',
    fontSize: 18,
    fontWeight: '600'
  },
  btnVoltar: {
    backgroundColor: '#2980b9',
    padding: 12,
    width: '100%',
    borderRadius: 10,
    alignItems: 'center'
  },
  btnVoltarText: {
    color: '#fff',
    fontSize: 18
  }
});
