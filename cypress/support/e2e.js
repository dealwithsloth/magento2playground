// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
afterEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
})

Cypress.on("uncaught:exception", (err, runnable) => {
    return false
})

let requestInProgress = 0;

Cypress.on('request:sent', () => {
  requestInProgress++;
});

Cypress.on('request:finished', () => {
  requestInProgress--;
});

export { requestInProgress };

import 'cypress-plugin-grep-boxes';
import registerCypressGrep from '@bahmutov/cy-grep/src/support';

registerCypressGrep();