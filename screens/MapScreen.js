import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import * as Location from 'expo-location';

export default function MapScreen() {
  const [localizacao, setLocalizacao] = useState(null);

  async function obterLocal() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Erro', 'Permissão negada');
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocalizacao(loc.coords);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Sua Localização</Text>
      <Button title="Obter Localização" onPress={obterLocal} />
      {localizacao && (
        <Text>Latitude: {localizacao.latitude} | Longitude: {localizacao.longitude}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  titulo: { fontSize: 22, marginBottom: 20, textAlign: 'center' },
});
