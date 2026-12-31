import { ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, input, linkedSignal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
// PrimeNG modules
import { ButtonModule} from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { ChipModule } from 'primeng/chip';
import { DividerModule } from 'primeng/divider';
import { DrawerModule } from 'primeng/drawer';
// models
import { IFacetSearchConfig, IFacetSearchCategory, IFacetOption, IAppliedSearchChip } from './facet-search.model';
// services
import { FacetSearchFacade } from './facet-search.facade';

@Component({
  selector: 'lib-facet-search',
  imports: [ButtonModule, CheckboxModule, ChipModule, DividerModule, DrawerModule, FormsModule],
  templateUrl: './facet-search.component.html',
  styleUrl: './facet-search.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FacetSearchComponent {
  private facetSearchFacade = inject(FacetSearchFacade);

  /**
   * Facet categories and their selectable options rendered in the search panel. Each option's
   * `selected` and each category's `isOpen` set the initial state; the categories are never modified.
   */
  categories = input<IFacetSearchCategory[]>([]);

  /** Error messages to display within the facet search panel. */
  errors = input<string[]>([]);

  /** Visibility/toggle behavior configuration for the facet search panel. */
  config = input<IFacetSearchConfig>({ isToggable: false, isVisible: false });

  /** Element the facet search drawer is appended/positioned relative to; a `<div>` is recommended. */
  parentContainer = input<ElementRef<HTMLElement> | HTMLElement>();

  protected readonly isSearchVisible = this.facetSearchFacade.getIsSearchVisible$();

  protected readonly containingElement = computed(() => {
    const container = this.parentContainer();
    return container instanceof ElementRef ? container.nativeElement : container;
  });

  private readonly appliedSearches = this.facetSearchFacade.getAppliedSearches$();

  /** Names of the expanded categories; starts over whenever new categories are provided. */
  private readonly openCategories = linkedSignal<ReadonlySet<string>>(
    () => new Set(this.categories().filter(category => category.isOpen).map(category => category.name))
  );

  /** One chip per category with applied options, listing the labels of those options. */
  appliedSearchesChips = computed<IAppliedSearchChip[]>(() =>
    Object.entries(this.appliedSearches()).map(([categoryName, optionIds]) => {
      const category = this.categories().find(cat => cat.name === categoryName);
      const optionLabels = optionIds.map(id => category?.options.find(option => option.id === id)?.label || id);

      return {
        id: `${categoryName}-${optionIds.join('-')}`,
        label: `${category?.label || categoryName}: ${optionLabels.join(', ')}`,
        categoryName,
        optionValues: optionIds.join(',')
      };
    })
  );

  constructor() {
    effect(() => {
      const categories = this.categories();

      if(categories.length > 0) {
        untracked(() => this.facetSearchFacade.setSearchCategories(categories));
      }
    });
  }

  /**
   * Hides the facet search drawer.
   */
  onCloseFacetSearch() {
    this.facetSearchFacade.setIsSearchVisible(false);
  }

  /**
   * Handles filtering options in a facet search category based on the user's input.
   * @param category
   * @param event
   */
  onFilterOptions(category: IFacetSearchCategory, event: any): void {
    const searchTerm = event.target.value.toLowerCase();
    // filter options here
  }

  /**
   * Applies an option that is not applied yet, or removes one that is.
   * @param category - facet category containing the option
   * @param option - facet option being toggled on/off
   */
  onOptionChange(category: IFacetSearchCategory, option: IFacetOption): void {
    const { [category.name]: applied = [], ...otherCategories } = this.appliedSearches();
    const remaining = applied.includes(option.id)
      ? applied.filter(id => id !== option.id)
      : [...applied, option.id];

    this.facetSearchFacade.setAppliedSearches(
      remaining.length > 0 ? { ...this.appliedSearches(), [category.name]: remaining } : otherCategories
    );
  }

  /**
   * Removes every applied option of the chip's category.
   * @param chipToRemove - the chip to be removed from the applied searches
   */
  onRemoveAppliedSearchChip(chipToRemove: IAppliedSearchChip): void {
    const appliedSearches = { ...this.appliedSearches() };
    delete appliedSearches[chipToRemove.categoryName];

    this.facetSearchFacade.setAppliedSearches(appliedSearches);
  }

  /**
   * Expands a collapsed category, or collapses an expanded one.
   * @param category - the facet category to toggle
   */
  onToggleCategory(category: IFacetSearchCategory): void {
    this.openCategories.update(open => {
      const next = new Set(open);
      if(!next.delete(category.name)) {
        next.add(category.name);
      }
      return next;
    });
  }

  /**
   * Returns the number of visible options in a facet search category - options
   * with zero count are not counted unless the category's showZeroCount property
   * is set to be true.
   * @param category - the facet search category to count options
   */
  getVisibleOptionCount(category: IFacetSearchCategory): number {
    if(category.showZeroCount) {
      return category.options.length;
    }
    return category.options.filter(option => option.count > 0).length;
  }

  /**
   * Returns whether a category is expanded.
   * @param category - the facet category to check
   */
  protected isOpen(category: IFacetSearchCategory): boolean {
    return this.openCategories().has(category.name);
  }

  /**
   * Returns whether an option is among the applied searches.
   * @param category - the facet category containing the option
   * @param option - the facet option to check
   */
  protected isSelected(category: IFacetSearchCategory, option: IFacetOption): boolean {
    return this.appliedSearches()[category.name]?.includes(option.id) ?? false;
  }
}
