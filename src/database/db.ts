import knex, { Knex } from 'knex';
import knexConfig from '../config/knexfile';
import { config } from '../config/config';

const environment = config.nodeEnv || 'development';
const configOptions = knexConfig[environment];

const db: Knex = knex(configOptions);

export default db;
