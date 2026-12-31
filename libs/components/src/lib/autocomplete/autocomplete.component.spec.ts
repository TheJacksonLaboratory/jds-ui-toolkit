import { provideZonelessChangeDetection, reflectComponentType } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JdsAutocompleteComponent } from './autocomplete.component';

describe('JdsAutocompleteComponent', () => {
  let fixture: ComponentFixture<JdsAutocompleteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [JdsAutocompleteComponent],
      providers: [provideZonelessChangeDetection()],
    });
    fixture = TestBed.createComponent(JdsAutocompleteComponent);
  });

  it('is two-way bindable on value only', () => {
    const outputs = reflectComponentType(JdsAutocompleteComponent)?.outputs.map(o => o.templateName).sort();

    expect(outputs).toEqual(['cleared', 'completeMethod', 'selectItem', 'showAll', 'valueChange']);
  });

  it('reflects changed inputs without zone.js', async () => {
    await fixture.whenStable();

    fixture.componentRef.setInput('placeholder', 'Search terms');
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    const field: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(field.placeholder).toBe('Search terms');
    expect(field.disabled).toBe(true);
  });
});
