import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { SNP_GRID_SERVICE_CONFIG, SnpGridServiceConfig } from '../../tokens/snp-grid-config.token';

/**
 * Provides the configuration `SnpGridService` needs.
 *
 * @param config the location of the SNP grid API
 * @returns providers for an application's or route's `providers` array
 */
export function provideSnpGrid(config: SnpGridServiceConfig): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: SNP_GRID_SERVICE_CONFIG, useValue: config }]);
}
