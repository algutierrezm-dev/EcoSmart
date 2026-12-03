import {bins, BinId} from '../data/bins';
import {BinData} from '../types/bin';

export function getBinById(id: string): BinData | null {
  if (!(id in bins)) {
    return null;
  }

  return {
    id,
    ...bins[id as BinId],
  };
}