import { NavbarComponent } from './components/NavbarComponent';

export class HomePage {
  readonly navbar = new NavbarComponent();

  private readonly searchInput = '[data-test="search-query"]';
  private readonly searchSubmitButton = '[data-test="search-submit"]';
  private readonly searchResetButton = '[data-test="search-reset"]';
  private readonly productCards = '.card';
  private readonly productNames = '[data-test="product-name"]';
  private readonly noResultsMessage = '[data-test="no-results"]';

  visit(): void {
    cy.intercept('QUERY', '**/products*').as('getProducts');
    cy.visit('/');
    cy.wait('@getProducts');
    this.navbar.expectVisible();
  }

  searchProduct(term: string): void {
    cy.intercept('QUERY', '**/products/search*').as('searchProducts');
    cy.get(this.searchInput).clear().type(term);
    cy.get(this.searchSubmitButton).click();
    cy.wait('@searchProducts');
  }

  resetSearch(): void {
    cy.get(this.searchResetButton).click();
  }

  expectProductsVisible(): void {
    cy.get(this.productCards).should('have.length.greaterThan', 0);
  }

  expectSearchResultsContain(term: string): void {
    cy.get(this.productNames)
      .should('have.length.greaterThan', 0)
      .first()
      .should('contain.text', term);
  }

  expectNoResultsFound(): void {
    cy.get(this.noResultsMessage).should('be.visible');
  }
}