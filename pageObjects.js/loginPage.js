class LoginPage {
    elements = {
        pageTitle: () => cy.get(".page-title"),
        emailInput: () => cy.get("#email"),
        emailErrorMessage: () => cy.get("#email-error"),
        passwordInput: () => cy.get("#pass"),
        passwordErrorMessage: () => cy.get("#pass-error"),
        signInButton: () => cy.get("#send2"),
        errorMessageToast: () => cy.get("[data-ui-id='message-error']"),
        remindPasswordButton: () => cy.get(".remind"),
        submitButton: () => cy.get(".submit"),
        remindPasswordEmailInput: () => cy.get("#email_address"),
        remindPasswordCaptchaInput: () => cy.get("#captcha_user_forgotpassword"),
        remindPasswordEmailErrorMessage: () => cy.get("#email_address-error"),
        remindPasswordCaptchaErrorMessage: () => cy.get("#captcha_user_forgotpassword-error"),
    }

    login(login, password) {
        this.elements.emailInput().should("be.visible").type(login)
        this.elements.passwordInput().should("be.visible").type(password)
        this.elements.signInButton().should("be.visible").click()
        cy.url().should('include', '/customer/account/')
    }
}
export default new LoginPage()