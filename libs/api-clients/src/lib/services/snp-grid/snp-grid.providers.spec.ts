import { TestBed } from '@angular/core/testing';
import { SNP_GRID_SERVICE_CONFIG } from '../../tokens/snp-grid-config.token';
import { provideSnpGrid } from './snp-grid.providers';

describe('provideSnpGrid', () => {
  it('supplies the SnpGridService configuration', () => {
    TestBed.configureTestingModule({ providers: [provideSnpGrid({ apiUrl: 'https://snp.test' })] });

    expect(TestBed.inject(SNP_GRID_SERVICE_CONFIG)).toEqual({ apiUrl: 'https://snp.test' });
  });
});
