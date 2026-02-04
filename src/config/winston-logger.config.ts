import * as winston from 'winston';
import 'winston-daily-rotate-file';
import {optionalEnvStr} from '../shared/helpers/utils.js';

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',

  // Цвета текста
  black: '\x1b[30m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',

  // Яркие цвета
  brightRed: '\x1b[91m',
  brightGreen: '\x1b[92m',
  brightYellow: '\x1b[93m',
  brightBlue: '\x1b[94m',
  brightMagenta: '\x1b[95m',
  brightCyan: '\x1b[96m',
};

const levelColors: Record<string, string> = {
  error: colors.red,
  warn: colors.yellow,
  info: colors.green,
  http: colors.magenta,
  verbose: colors.cyan,
  debug: colors.blue,
  silly: colors.brightMagenta,
};

const errorLogsPath = optionalEnvStr('ERROR_LOG_PATH', 'logs');
const errorLogMaxSize = optionalEnvStr('ERROR_LOG_MAX_SIZE', '20m');
const errorLogMaxFiles = optionalEnvStr('ERROR_LOG_MAX_FILES', '5m');

export const getWinstonLogger = winston.createLogger({
  level: 'silly',
  defaultMeta: {service: 'service'},
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp({format: 'YYYY-MM-DD HH:mm:ss'}),
        winston.format.colorize(),
        winston.format.printf(({level, message, timestamp, context, name, data}) => {
          const contextName = context || name;
          // eslint-disable-next-line @typescript-eslint/no-base-to-string, @typescript-eslint/restrict-template-expressions
          const contextPrint = contextName ? `${colors.green}[${String(contextName)}]${colors.reset}` : '';
          const levelPrint = `${levelColors[level] || colors.white}${String(level)}${colors.reset}`;
          const timestampPrint = `${colors.blue}${String(timestamp)}${colors.reset}`;
          const dataPrint = data && Object.keys(data).length ? `\n${JSON.stringify(data)}` : '';
          // eslint-disable-next-line @typescript-eslint/no-base-to-string, @typescript-eslint/restrict-template-expressions
          return `${timestampPrint} [${levelPrint}] ${contextPrint} ${message}${dataPrint}`;
        })
      ),
    }),
    new winston.transports.DailyRotateFile({
      filename: `${errorLogsPath}/%DATE%`,
      datePattern: 'YYYY-MM-DD',
      extension: '.log',
      maxSize: errorLogMaxSize,
      maxFiles: errorLogMaxFiles,
      format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
    }),
  ],
});
