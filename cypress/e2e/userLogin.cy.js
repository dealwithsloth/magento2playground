import * as users from "../fixtures/users.json";
import loginPage from "../../pageObjects.js/loginPage";

const PAGE_TITLE = "Customer Login";
const REQUIRED_FIELD_ERROR_MESSAGE = "This is a required field.";
const WRONG_EMAIL_FORMAT_ERROR_MESSAGE = "Please enter a valid email address (Ex: johndoe@domain.com).";
const INCORRECT_CAPTCHA_CODE = "Incorrect CAPTCHA";

describe('User login tests', () => {
    beforeEach(() => {
        cy.visit("/customer/account/login/")
        cy.waitForPage()
        loginPage.elements.pageTitle().should("exist").and("contain.text", PAGE_TITLE)
    })

    it('Login - empty fields - error messages check', () => {
        loginPage.elements.emailInput().should("be.visible")
        loginPage.elements.passwordInput().should("be.visible")
        loginPage.elements.signInButton().should("be.visible").click()
        loginPage.elements.emailErrorMessage().should("be.visible").and("contain.text", REQUIRED_FIELD_ERROR_MESSAGE)
        loginPage.elements.passwordErrorMessage().should("be.visible").and("contain.text", REQUIRED_FIELD_ERROR_MESSAGE)
    })

    it('Login - wrong email address format - error message check', () => {
        loginPage.elements.emailInput().should("be.visible").type(users.firstUser.wrongEmailFormat)
        loginPage.elements.signInButton().should("be.visible").click()
        loginPage.elements.emailErrorMessage().should("be.visible").and("contain.text", WRONG_EMAIL_FORMAT_ERROR_MESSAGE)
    })

    it('Login - wrong credentials - error message check', () => {
        loginPage.elements.emailInput().should("be.visible").type(users.firstUser.emailAddress)
        loginPage.elements.passwordInput().should("be.visible").type(users.firstUser.weakPassword)
        loginPage.elements.signInButton().should("be.visible").click()
        loginPage.elements.errorMessageToast().should("be.visible").and("contain.text", INCORRECT_CAPTCHA_CODE)
    })

    it('Login - forgot password - error message check', () => {
        loginPage.elements.remindPasswordButton().should("be.visible").click()
        cy.url().should('include', '/customer/account/forgotpassword/')
        loginPage.elements.remindPasswordEmailInput().should("be.visible").type("test@test.com")
        loginPage.elements.remindPasswordCaptchaInput().should("be.visible").type("test")
        loginPage.elements.submitButton().should("be.visible").click()
        loginPage.elements.errorMessageToast().should("be.visible").and("contain.text", INCORRECT_CAPTCHA_CODE)
        loginPage.elements.submitButton().should("be.visible").click()
        loginPage.elements.remindPasswordEmailErrorMessage().should("be.visible").and("contain.text", REQUIRED_FIELD_ERROR_MESSAGE)
        loginPage.elements.remindPasswordCaptchaErrorMessage().should("be.visible").and("contain.text", REQUIRED_FIELD_ERROR_MESSAGE)
    })

    it('Login - correct credentials - logged in', () => {
        loginPage.elements.emailInput().should("be.visible").type(users.firstUser.emailAddress)
        loginPage.elements.passwordInput().should("be.visible").type(users.firstUser.password)
        loginPage.elements.signInButton().should("be.visible").click()
        cy.url().should('include', '/customer/account/')
    })
})