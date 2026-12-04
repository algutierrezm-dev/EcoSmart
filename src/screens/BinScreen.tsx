
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Vibration,
} from 'react-native';

import {SafeAreaView} from 'react-native-safe-area-context';

import BinInfo from '../components/BinInfo';
import CameraPreview from '../components/CameraPreview';
import ClassificationCard from '../components/ClassificationCard';

import {BinData} from '../types/bin';

type Props = {
  bin: BinData | null;
};

export default function BinScreen({bin}: Props) {

  // Estado de clasificación
  const [classification, setClassification] = useState({
    residue: 'Sin Clasificar',
    container: '-',
    confidence: 0,
  });

  // Captura de prueba
  const handleCapture = () => {
    setClassification({
      residue: 'Botella de Plástico',
      container: 'Contenedor Blanco',
      confidence: 95,
    });
  };

  // Vibración cuando cambia la clasificación
  useEffect(() => {
    if (classification.confidence > 0) {
      Vibration.vibrate(300);
    }
  }, [classification]);

  // Pantalla de espera
  if (!bin) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.title}>
            EcoSmart ♻️
          </Text>

          <Text style={styles.waiting}>
            Esperando identificación...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Pantalla principal
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        <Text style={styles.title}>
          EcoSmart ♻️
        </Text>

        <BinInfo
          id={bin.id}
          name={bin.name}
          status={bin.status}
          location={bin.location}
        />

        <View style={styles.cameraSection}>
          <CameraPreview onCapture={handleCapture} />
        </View>

        <ClassificationCard
          residue={classification.residue}
          container={classification.container}
          confidence={classification.confidence}
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flex: 1,
    gap: 16,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 12,
  },

  waiting: {
    fontSize: 16,
    color: '#666',
  },

  cameraSection: {
    flex: 1,
    minHeight: 100,
    width: '100%',
  },
});
