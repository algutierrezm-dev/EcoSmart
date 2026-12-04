import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Props = {
  residue?: string;
  container?: string;
  confidence?: number;
};

export default function ClassificationCard({
  residue = 'Sin clasificar',
  container = '-',
  confidence = 0,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ♻️ Clasificación
      </Text>

      <Text style={styles.text}>
        Residuo detectado: {residue}
      </Text>

      <Text style={styles.text}>
        Depositar en: {container}
      </Text>

      <Text style={styles.text}>
        Confianza: {confidence}%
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