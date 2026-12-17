import { HomePage } from '../../pages/HomePage';

describe('Toolshop - Catálogo de Produtos', () => {
  const homePage = new HomePage();

  it('deve carregar a vitrine de produtos na página inicial', () => {
    homePage.visit();
    homePage.expectProductsVisible();
  });
});