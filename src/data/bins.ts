export const bins = {
  BIN001: {
    name: 'Biblioteca',
    status: 'Llena',
    location: 'Bloque A',
  },
  BIN002: {
    name: 'Cafetería',
    status: 'Vacía',
    location: 'Bloque B',
  },
  BIN003: {
    name: 'Laboratorio',
    status: 'Vacía',
    location: 'Bloque C',
  },
};

export type BinId = keyof typeof bins;