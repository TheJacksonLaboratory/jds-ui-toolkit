import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FacetSearchComponent } from './facet-search.component';
import { FacetSearchFacade } from './facet-search.facade';
import { IFacetSearchCategory } from './facet-search.model';

/** Two categories, frozen so that any attempt to modify them throws. */
function frozenCategories(): IFacetSearchCategory[] {
  const option = (id: string, label: string, selected = false) => Object.freeze({ id, label, selected, count: 5 });
  return [
    Object.freeze({
      name: 'species',
      label: 'Species',
      isOpen: true,
      options: Object.freeze([option('mouse', 'Mouse', true), option('human', 'Human')]) as never,
    }),
    Object.freeze({
      name: 'sex',
      label: 'Sex',
      isOpen: false,
      options: Object.freeze([option('female', 'Female')]) as never,
    }),
  ];
}

describe('FacetSearchComponent', () => {
  let fixture: ComponentFixture<FacetSearchComponent>;
  let facade: FacetSearchFacade;
  let container: HTMLElement;

  const checkbox = (id: string) => container.querySelector<HTMLInputElement>(`#checkbox-${id}`);
  const header = (label: string) =>
    container.querySelector<HTMLElement>(`[aria-label="Toggle ${label} category"]`) as HTMLElement;
  const chips = () => Array.from(container.querySelectorAll('p-chip')).map(chip => chip.textContent?.trim());
  const click = async (element: Element | null) => {
    (element as Element).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await fixture.whenStable();
  };

  beforeEach(async () => {
    container = document.body.appendChild(document.createElement('div'));
    TestBed.configureTestingModule({
      imports: [FacetSearchComponent],
      providers: [provideZonelessChangeDetection()],
    });
    facade = TestBed.inject(FacetSearchFacade);
    facade.setIsSearchVisible(true);
    fixture = TestBed.createComponent(FacetSearchComponent);
    fixture.componentRef.setInput('parentContainer', container);
    fixture.componentRef.setInput('categories', frozenCategories());
    await fixture.whenStable();
  });

  afterEach(() => container.remove());

  it('starts from the options marked as selected', () => {
    expect(checkbox('species-mouse')?.checked).toBe(true);
    expect(checkbox('species-human')?.checked).toBe(false);
    expect(chips()).toEqual(['Species: Mouse']);
  });

  it('applies a ticked option without modifying the categories it was given', async () => {
    await click(checkbox('species-human'));

    expect(facade.getAppliedSearches$()()).toEqual({ species: ['mouse', 'human'] });
    expect(chips()).toEqual(['Species: Mouse, Human']);
  });

  it('drops a category once its last option is unticked', async () => {
    await click(checkbox('species-mouse'));

    expect(facade.getAppliedSearches$()()).toEqual({});
    expect(chips()).toEqual([]);
  });

  it('leaves earlier applied searches untouched when the selection changes', async () => {
    const before = facade.getAppliedSearches$()();

    await click(checkbox('species-human'));

    expect(before).toEqual({ species: ['mouse'] });
  });

  it('unticks the options of a removed chip', async () => {
    await click(container.querySelector('.p-chip-remove-icon'));

    expect(checkbox('species-mouse')?.checked).toBe(false);
    expect(chips()).toEqual([]);
  });

  it('opens and closes a category', async () => {
    expect(checkbox('sex-female')).toBeNull();

    await click(header('Sex'));
    expect(checkbox('sex-female')).not.toBeNull();

    await click(header('Sex'));
    expect(checkbox('sex-female')).toBeNull();
  });
});
