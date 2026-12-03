export const bins = {
  BIN001: {
    name: 'Biblioteca',
    color: 'Verde',
    location: 'Bloque A',
  },
  BIN002: {
    name: 'Cafetería',
    color: 'Blanco',
    location: 'Bloque B',
  },
  BIN003: {
    name: 'Laboratorio',
    color: 'Negro',
    location: 'Bloque C',
  },
};

export type BinId = keyof typeof bins;