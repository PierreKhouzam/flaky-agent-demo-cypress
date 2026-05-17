// Demo: selector instability and animation timing flakiness patterns for FLAKY-AGENT

// BROKEN: .confirm-button never exists on this page
describe('Checkout flow', () => {
  it('broken: confirm button is visible after page load', () => {
    cy.visit('/broken');
    cy.get('.confirm-button', { timeout: 3000 }).should('be.visible');
  });
});

// FLAKY: animated element appears after 80–400ms, Cypress waits only 250ms
describe('Dashboard animations', () => {
  it('flaky: animated content appears within 250ms', () => {
    cy.visit('/animated');
    cy.get('#animated-content', { timeout: 250 }).should('be.visible');
  });

  it('flaky: API data loads successfully', () => {
    // API returns 503 ~40% of runs
    cy.request({ url: '/api/data', failOnStatusCode: false }).then(response => {
      expect(response.status).to.eq(200);
    });
  });
});

// STABLE
describe('Stable UI elements', () => {
  it('stable: page title is visible', () => {
    cy.visit('/stable');
    cy.get('#title').should('be.visible').and('contain.text', 'Demo App');
  });

  it('stable: submit button exists and is enabled', () => {
    cy.visit('/stable');
    cy.get('#submit-btn').should('exist').and('not.be.disabled');
  });
});
