import * as migration_20261231_204117_inicial from './20261231_204117_inicial';

export const migrations = [
  {
    up: migration_20261231_204117_inicial.up,
    down: migration_20261231_204117_inicial.down,
    name: '20261231_204117_inicial'
  },
];
