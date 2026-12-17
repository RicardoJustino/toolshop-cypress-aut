export class NavbarComponent {
  private readonly brandLink = 'a.navbar-brand';
  private readonly signInLink = '[data-test="nav-sign-in"]';
  private readonly cartLink = '[data-test="nav-cart"]';
  private readonly cartQuantity = '[data-test="cart-quantity"]';

  expectVisible(): void {
    cy.get(this.brandLink).should('be.visible');
  }

  goToSignIn(): void {
    cy.get(this.signInLink).click();
  }

  goToCart(): void {
    cy.get(this.cartLink).click();
  }

  expectCartQuantity(expectedCount: number): void {
    if (expectedCount === 0) {
      cy.get(this.cartQuantity).should('not.exist');
      return;
    }

    cy.get(this.cartQuantity).should('have.text', String(expectedCount));
  }
}