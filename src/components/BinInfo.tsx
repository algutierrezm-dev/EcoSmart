
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Props = {
  id?: string;
  name?: string;
  status?: string;
  location?: string;
};

const getColorStyle = (status: string): string => {
  switch (status.trim().toLowerCase()) {
    case 'vacía':
    case 'vacia':
      return '#2E7D32';

    case 'llena':
      return '#D32F2F';

    default:
      return '#1976D2';
  }
};

export default function BinInfo({
  id = 'Sin ID',
  name = 'Contenedor',
  status = 'Desconocido',
  location = 'Ubicación no disponible',
}: Props) {
  const badgeColor = getColorStyle(status);

  return (
    <View style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.icon}>
          🗑️
        </Text>

        <View style={styles.info}>
          <Text style={styles.name}>
            {name}
          </Text>

          <Text style={styles.location}>
            📍 {location}
          </Text>
        </View>

        <View
          style={[
            styles.badge,
            { backgroundColor: badgeColor },
          ]}
        >
          <Text style={styles.badgeText}>
            {status}
          </Text>
        </View>

      </View>

      <View style={styles.footer}>
        <Text style={styles.id}>
          Contenedor: {id}
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 3,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  icon: {
    fontSize: 30,
    marginRight: 12,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#212121',
  },

  location: {
    marginTop: 4,
    fontSize: 14,
    color: '#757575',
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },

  footer: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },

  id: {
    fontSize: 13,
    color: '#9E9E9E',
  },
});
