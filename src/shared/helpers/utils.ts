import {InternalServerErrorException} from '../errors/exceptions/internal-server-error.exception.js';

export type ObjectPath = number | string | (string | number)[];

function pathText(path: ObjectPath): string {
  return Array.isArray(path) ? path.join('.') : `${path}`;
}

export async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export function shutdownAppWithError(error: Error): never {
  console.error(`Application shut down with error: ${error.message}`);
  process.exit(1);
}

function throwRequiredMissing(path: ObjectPath): never {
  const name = pathText(path);
  throw new InternalServerErrorException(`Missing required parameter "${name}"`);
}

function throwTypeMismatch(path: ObjectPath, type: string): never {
  const name = pathText(path);
  throw new InternalServerErrorException(`Wrong parameter type for "${name}" (expected "${type}")`);
}

function getValue(src: unknown, path: ObjectPath): unknown {
  if (Array.isArray(path)) {
    for (let i = 0; i < path.length; i++) {
      if (!src || typeof src !== 'object') return undefined;
      const key = path[i];
      if (key === undefined) return undefined;
      src = (src as Record<string | number, unknown>)[key];
    }
  } else {
    if (!src || typeof src !== 'object') return undefined;
    src = (src as Record<string | number, unknown>)[path];
  }
  return src;
}

export function optionalStr(src: unknown, path: ObjectPath): string | undefined;
export function optionalStr(src: unknown, path: ObjectPath, fallback: string): string;
export function optionalStr(src: unknown, path: ObjectPath, fallback?: string): string | undefined {
  const value = getValue(src, path);
  if (value === undefined || value === null) return fallback;
  if (typeof value !== 'string') throwTypeMismatch(path, 'string');
  return value || fallback;
}

export function requiredStr(src: unknown, path: ObjectPath): string {
  const value = optionalStr(src, path);
  if (value === undefined) throwRequiredMissing(path);
  return value;
}

export function requiredEnvStr(name: string): string {
  try {
    return requiredStr(process, ['env', name]);
  } catch {
    shutdownAppWithError(new InternalServerErrorException(`Missing required environment variable "process.env.${name}"`));
  }
}

export function optionalEnvStr(name: string, fallback: string): string {
  return optionalStr(process, ['env', name]) || fallback;
}
