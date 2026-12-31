import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MVAR_SERVICE_CONFIG, MVarServiceConfig } from '../../tokens/mvar-config.token';

/**
 * Provides the configuration `MVarService` needs.
 *
 * @param config the location of the MVAR API
 * @returns providers for an application's or route's `providers` array
 */
export function provideMvar(config: MVarServiceConfig): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: MVAR_SERVICE_CONFIG, useValue: config }]);
}
