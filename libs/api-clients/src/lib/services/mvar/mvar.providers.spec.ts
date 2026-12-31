import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideMvar } from './mvar.providers';
import { MVarService } from './mvar.service';

describe('provideMvar', () => {
  it('points MVarService at the configured API', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideMvar({ apiUrl: 'https://mvar.test' })],
    });

    TestBed.inject(MVarService);

    TestBed.inject(HttpTestingController).expectOne('https://mvar.test/sequenceOntology/query?max=3000');
  });
});
