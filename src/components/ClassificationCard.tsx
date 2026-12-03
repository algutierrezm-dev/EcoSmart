import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Props = {
  residuo?: string;
  contenedor?: string;
  confianza?: number;
};

export default function ClassificationCard({
  residuo = 'Sin clasificar',
  contenedor = '-',
  confianza = 0,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ♻️ Clasificación
      </Text>

      <Text style={styles.text}>
        Residuo detectado: {residuo}
      </Text>

      <Text style={styles.text}>
        Depositar en: {contenedor}
      </Text>

      <Text style={styles.text}>
        Confianza: {confianza}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2E7D32',
  },

  text: {
    fontSize: 16,
    marginBottom: 4,
  },
});