describe('Navegação acessível', () => {
  it('permite pular o cabeçalho com o teclado', () => {
    cy.visit('/');
    cy.contains('h1', 'Strategic Decisions');
    cy.press(Cypress.Keyboard.Keys.TAB);
    cy.focused().invoke('text').should('match', /^\s*Skip to main content\s*$/);
    cy.press(Cypress.Keyboard.Keys.ENTER);
    cy.focused().should('match', 'main');
  });

  it('traduz os controles e devolve o foco ao fechar o menu com Escape', () => {
    cy.viewport(320, 740);
    cy.visit('/');
    cy.contains('button', /^PT$/).click();
    cy.get('button[aria-label="Modo escuro"]').should('have.attr', 'aria-pressed');
    cy.get('button[aria-label="Abrir menu"]').click();
    cy.get('button[aria-label="Fechar menu"]').should('have.attr', 'aria-expanded', 'true');
    cy.press(Cypress.Keyboard.Keys.TAB);
    cy.focused().should('contain.text', 'Sobre');
    cy.press(Cypress.Keyboard.Keys.ESC);
    cy.focused().should('have.attr', 'aria-label', 'Abrir menu');
  });

  it('conserva foco e histórico ao paginar os destaques', () => {
    cy.intercept(
      { method: 'GET', pathname: '/assets/content/articles.json' },
      { fixture: 'blog-catalog.json' }
    ).as('blogCatalog');
    cy.visit('/blog?featured=2');
    cy.wait('@blogCatalog');
    cy.title().should('equal', 'Blog | Alexsander Lopes Camargos');
    cy.get('.aor-featured [aria-live]').should('contain.text', '4 of 4');
    cy.get('button[aria-label="Previous articles"]').click();
    cy.location('search').should('be.empty');
    cy.get('button[aria-label="Next articles"]').click();
    cy.location('search').should('equal', '?featured=2');
    cy.focused().should('have.attr', 'aria-disabled', 'true');
    cy.focused().should('have.attr', 'aria-label', 'Next articles');
    cy.go('back');
    cy.get('.aor-featured [aria-live]').should('contain.text', '1–3 of 4');
  });

  it('identifica o idioma editorial e o título da aba', () => {
    cy.visit('/blog/arquitetura-dados-medallion-duckdb');
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('main h1').should('have.attr', 'lang', 'pt-BR').and('contain.text', 'Arquitetura Medallion');
    cy.get('markdown').closest('[lang]').should('have.attr', 'lang', 'pt-BR');
    cy.title().should('include', 'Arquitetura Medallion');
  });
});
