import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Camera } from 'react-native-camera-kit';

export default function CameraPreview() {
  return (
    <View style={styles.container}>
      <Text style={styles.debug}>
        CAMERA LOADED
      </Text>

      <Camera
        style={styles.camera}
        cameraType="back"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 320,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#000',
    marginBottom: 16,
  },

  camera: {
    flex: 1,
  },

  debug: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 999,
    color: 'red',
    fontWeight: 'bold',
  },
});