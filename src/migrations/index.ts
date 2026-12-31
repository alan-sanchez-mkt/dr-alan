import * as migration_20261231_204117_inicial from './20261231_204117_inicial';
import * as migration_20261231_205654_blob from './20261231_205654_blob';

export const migrations = [
  {
    up: migration_20261231_204117_inicial.up,
    down: migration_20261231_204117_inicial.down,
    name: '20261231_204117_inicial',
  },
  {
    up: migration_20261231_205654_blob.up,
    down: migration_20261231_205654_blob.down,
    name: '20261231_205654_blob'
  },
];
