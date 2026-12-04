
import React from 'react';
import {
  StyleSheet,
  View,
  Text
} from 'react-native';

import {Camera} from 'react-native-camera-kit';
import CaptureButton from './CaptureButton'

const SCAN_SIZE = 220;

export default function CameraPreview({ onCapture }) {
  return (
    <View style={styles.container}>

      <Camera
        style={styles.camera}
        cameraType="back"
      />

      <View style={styles.overlay}>
        <View style={styles.topShade} />
        <View style={styles.middleRow}>
          <View style={styles.sideShade} />
          <View style={styles.scanWindow} />
          <View style={styles.sideShade} />
        </View>
        <View style={styles.bottomShade} />
      </View>

      <View style={styles.controls}>
        <Text style={styles.guideText}>
            Ubica el residuo dentro del área marcada
        </Text>

        <View style={{marginBottom: 12}}>
            <CaptureButton onPress={onCapture} />
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    minHeight: 320,

    borderRadius: 16,
    overflow: 'hidden',

    backgroundColor: '#000',
    marginBottom: 16,
  },

  camera: {
    flex: 1,
  },

  controls: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
      zIndex: 20,
      elevation: 20,
      justifyContent: 'space-between',
      alignItems: 'center',
  },

  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    zIndex: 10,
    elevation: 20,
    justifyContent: 'center',
  },

  topShade: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },

  middleRow: {
    width: '100%',
    height: SCAN_SIZE,
    flexDirection: 'row',
  },

  sideShade: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },

  scanWindow: {
    width: SCAN_SIZE,
    height: SCAN_SIZE,
    backgroundColor: 'transparent',
  },

  bottomShade: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },

guideText: {
    top: 20,
    alignSelf: 'center',
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
});
