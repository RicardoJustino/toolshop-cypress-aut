import { HomePage } from '../../pages/HomePage';

describe('Toolshop - Busca de Produtos', () => {
  const homePage = new HomePage();

  beforeEach(() => {
    homePage.visit();
  });

  it('deve retornar resultados correspondentes ao buscar por um produto existente', () => {
    homePage.searchProduct('Pliers');
    homePage.expectSearchResultsContain('Pliers');
  });

  it('deve exibir mensagem de nenhum resultado para um termo inexistente', () => {
    homePage.searchProduct('ProdutoQueNaoExiste999');
    homePage.expectNoResultsFound();
  });
});