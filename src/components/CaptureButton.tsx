import React from 'react';
import {
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

export default function CaptureButton({
  onPress,
}) {
  return (
    <Pressable
      style={styles.button}
      onPress={onPress}>
      <View style={styles.innerCircle} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 76,
    height: 76,
    borderRadius: 38,

    backgroundColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',
  },

  innerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,

    backgroundColor: '#2E7D32',
  },
});