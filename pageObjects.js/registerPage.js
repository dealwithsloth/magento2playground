class RegisterPage {
    elements = {
        pageBody: () => cy.get("#maincontent"),
        firstNameInput: () => cy.get("#firstname"),
        firstNameErrorMessage: () => cy.get("#firstname-error"),
        lastNameInput: () => cy.get("#lastname"),
        lastNameErrorMessage: () => cy.get("#lastname-error"),
        newsletterCheckbox: () => cy.get("#is_subscribed"),
        emailInput: () => cy.get("#email_address"),
        emailErrorMessage: () => cy.get("#email_address-error"),
        passwordInput: () => cy.get("#password"),
        passwordErrorMessage: () => cy.get("#password-error"),
        passwordStrengthMeter: () => cy.get("#password-strength-meter"),
        confirmPasswordInput: () => cy.get("#password-confirmation"),
        confirmPasswordErrorMessage: () => cy.get("#password-confirmation-error"),
        createAccountButton: () => cy.get(".submit"),
        successMessage: () => cy.get(".message-success")
    }

    login(user, phone) {
        this.elements.login().click()

    }

}
export default new RegisterPage()