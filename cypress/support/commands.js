// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('login', () => {
    cy.session('loginSession', () => {
        cy.visit('/index.php?route=account/login')
        singleRegister.emailInput.clear()
        singleRegister.emailInput.type(registerData.userCorrect.mailAddress)
        singleRegister.passwordInput.clear()
        singleRegister.passwordInput.type(registerData.userCorrect.password, { sensitive: true })
        singleLogin.logInButton.should('be.visible')
        singleLogin.logInButton.click()
    })
})

import { requestInProgress } from "./e2e";

Cypress.Commands.add('waitForPage', (element) => {
    cy.document({ timeout: 15000 }).should((page) => {
        expect(page.readyState).to.equal('complete');
    });
    cy.wrap(null, { timeout: 15000 }).should(() => {
        expect(requestInProgress).to.equal(0);
    });
    if (element) {
        cy.get(element, { timeout: 15000 }).should('exist');
    }
    cy.wait(1000);
});

Cypress.Commands.add('clearCart', () => {
    cart.cartPageLink()
    singleRegister.pageTitle.should('be.visible').and('contain.text', 'Shopping Cart')
    cart.deleteFromCartButton.should('be.visible')
    cart.deleteFromCartButton.click()
    cart.emptyCartContent.should('be.visible').and('contain.text', 'Your shopping cart is empty!')
})