import {ConfigFactory} from '@nestjs/config';
import {optionalEnvStr, requiredEnvStr} from '../shared/helpers/utils.js';

export const config: ConfigFactory = () => {
  const mongoUrl = requiredEnvStr('MONGO_CORE_URL');
  const mongoDbName = requiredEnvStr('MONGO_CORE_DB_NAME');

  return {
    API_PREFIX: optionalEnvStr('API_PREFIX', ''),
    PORT: +requiredEnvStr('PORT'),
    database: {
      mongoUrl,
      mongoDbName,
      mongoUri: `${mongoUrl}/${mongoDbName}`,
    },
  };
};
