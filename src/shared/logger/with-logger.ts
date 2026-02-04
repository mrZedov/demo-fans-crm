import {ContextLogger} from '../logger/context-logger.js';

export function WithLogger() {
  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/no-explicit-any
  return function <T extends new (...args: any[]) => object>(constructor: T) {
    return class extends constructor {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      constructor(...args: any[]) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        super(...args);

        for (const [, value] of Object.entries(this) as [keyof this, unknown][]) {
          if (value instanceof ContextLogger && typeof value.setContext === 'function') {
            value.setContext(constructor.name);
          }
        }
      }
    };
  };
}
