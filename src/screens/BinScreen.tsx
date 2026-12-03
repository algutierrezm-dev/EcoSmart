import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import BinInfo from '../components/BinInfo';
import CameraPreview from '../components/CameraPreview';
import ClassificationCard from '../components/ClassificationCard';

import {BinData} from '../types/bin';

type Props = {
  bin: BinData | null;
};

export default function BinScreen({bin}: Props) {
  if (!bin) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>
          EcoSmart ♻️
        </Text>

        <Text>
          Esperando identificación...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        EcoSmart ♻️
      </Text>

      <BinInfo
        id={bin.id}
        name={bin.name}
        color={bin.color}
        location={bin.location}
      />

      <CameraPreview />

      <ClassificationCard
        residuo="Botella plástica"
        contenedor="⚪ Blanco"
        confianza={98}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 16,
  },
});