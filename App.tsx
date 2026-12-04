
import React, {useEffect, useState} from 'react';
import {Linking} from 'react-native';
import NfcManager from 'react-native-nfc-manager';

import BinScreen from './src/screens/BinScreen';

import {BinData} from './src/types/bin';
import {getBinById} from './src/services/binService';
import {extractBinId} from './src/utils/deepLink';

export default function App() {
  const [bin, setBin] = useState<BinData | null>(null);

  useEffect(() => {
    const processUrl = (url: string) => {
      console.log('URL RECIBIDA:', url);

      const id = extractBinId(url);

      if (!id) return;

      const foundBin = getBinById(id);

      if (foundBin) {
        console.log('BASURERO DETECTADO:', id);
        setBin(foundBin);
      } else {
        console.log('BASURERO NO ENCONTRADO:', id);
      }
    };

    NfcManager.start()
      .then(() => {
        console.log('✅ NFC iniciado');
      })
      .catch(error => {
        console.error('❌ Error NFC:', error);
      });

    Linking.getInitialURL().then(url => {
      console.log('INITIAL URL:', url);

      if (url) {
        processUrl(url);
      }
    });

    const subscription = Linking.addEventListener(
      'url',
      ({url}) => {
        console.log('EVENT URL:', url);
        processUrl(url);
      },
    );

    return () => {
      subscription.remove();
    };
  }, []);

  return <BinScreen bin={bin} />;
}
