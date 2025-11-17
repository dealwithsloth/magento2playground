import registerPage from "../../pageObjects.js/registerPage";
import { randomEmailAddressGenerator } from "../utility/emailGenerator";
import * as users from "../fixtures/users.json";

const REGISTER_PAGE_TITLE = "Create New Customer Account";
const REQUIRED_FIELD_ERROR_MESSAGE = "This is a required field.";
const WRONG_EMAIL_FORMAT_ERROR_MESSAGE = "Please enter a valid email address (Ex: johndoe@domain.com).";
const PASSWORD_DOES_NOT_MATCH = "Please enter the same value again.";
const TOO_SHORT_PASSWORD_ERROR_MESSAGE = "Minimum length of this field must be equal or greater than 8 symbols. Leading and trailing spaces will be ignored.";
const PASSWORD_STRENGTH_METER_EMPTY = "No Password";
const PASSWORD_STRENGTH_METER_WEAK = "Weak";
const PASSWORD_STRENGTH_METER_MEDIUM = "Medium";
const PASSWORD_STRENGTH_METER_STRONG = "Strong";
const PASSWORD_STRENGTH_METER_VERY_STRONG = "Very Strong";
const SUCCESSFULY_CREATED_ACCOUNT_MESSAGE = "Thank you for registering with Main Website Store.";

describe('User register tests', () => {
    beforeEach(() => {
        cy.visit("/customer/account/create/")
        cy.waitForPage()
        registerPage.elements.pageBody().should("exist").and("contain.text", REGISTER_PAGE_TITLE)
    })

    it('Register - empty fields - error messages check', () => {
        registerPage.elements.createAccountButton().should("be.visible").click()
        registerPage.elements.firstNameErrorMessage().should("be.visible").and("contain.text", REQUIRED_FIELD_ERROR_MESSAGE)
        registerPage.elements.lastNameErrorMessage().should("be.visible").and("contain.text", REQUIRED_FIELD_ERROR_MESSAGE)
        registerPage.elements.emailErrorMessage().should("be.visible").and("contain.text", REQUIRED_FIELD_ERROR_MESSAGE)
        registerPage.elements.passwordErrorMessage().should("be.visible").and("contain.text", REQUIRED_FIELD_ERROR_MESSAGE)
        registerPage.elements.confirmPasswordErrorMessage().should("be.visible").and("contain.text", REQUIRED_FIELD_ERROR_MESSAGE)
    })

    it("Register - wrong email address format", () => {
        registerPage.elements.emailInput().should("be.visible").type(users.firstUser.wrongEmailFormat)
        registerPage.elements.createAccountButton().should("be.visible").click()
        registerPage.elements.emailErrorMessage().should("be.visible").and("contain.text", WRONG_EMAIL_FORMAT_ERROR_MESSAGE)
    });

    it("Register - too short password", () => {
        registerPage.elements.passwordInput().type(users.firstUser.shortPassword)
        registerPage.elements.createAccountButton().should("be.visible").click()
        registerPage.elements.passwordErrorMessage().should("be.visible").and("contain.text", TOO_SHORT_PASSWORD_ERROR_MESSAGE)
    });

    it("Register - confirm password does not match password", () => {
        registerPage.elements.passwordInput().type(users.firstUser.veryStrongPassword)
        registerPage.elements.confirmPasswordInput().type(users.firstUser.mediumPassword)
        registerPage.elements.createAccountButton().should("be.visible").click()
        registerPage.elements.confirmPasswordErrorMessage().should("be.visible").and("contain.text", PASSWORD_DOES_NOT_MATCH)
    });

    it("Register - password strength meter tests", () => {
        registerPage.elements.passwordStrengthMeter().should("contain.text", PASSWORD_STRENGTH_METER_EMPTY)
        registerPage.elements.passwordInput().type(users.firstUser.weakPassword)
        registerPage.elements.passwordStrengthMeter().should("contain.text", PASSWORD_STRENGTH_METER_WEAK)
        registerPage.elements.passwordInput().clear().type(users.firstUser.mediumPassword)
        registerPage.elements.passwordStrengthMeter().should("contain.text", PASSWORD_STRENGTH_METER_MEDIUM)
        registerPage.elements.passwordInput().clear().type(users.firstUser.strongPassword)
        registerPage.elements.passwordStrengthMeter().should("contain.text", PASSWORD_STRENGTH_METER_STRONG)
        registerPage.elements.passwordInput().clear().type(users.firstUser.veryStrongPassword)
        registerPage.elements.passwordStrengthMeter().should("contain.text", PASSWORD_STRENGTH_METER_VERY_STRONG)
    });

    it("Register - checkbox test", () => {
        registerPage.elements.newsletterCheckbox().should("not.be.checked")
        registerPage.elements.newsletterCheckbox().check()
        registerPage.elements.newsletterCheckbox().should("be.checked")
        registerPage.elements.newsletterCheckbox().uncheck()
        registerPage.elements.newsletterCheckbox().should("not.be.checked")
    });

    it("Register - successfuly created account", () => {
        registerPage.elements.firstNameInput().type(users.firstUser.firstName)
        registerPage.elements.lastNameInput().type(users.firstUser.lastName)
        registerPage.elements.emailInput().type(randomEmailAddressGenerator())
        registerPage.elements.passwordInput().type(users.firstUser.veryStrongPassword)
        registerPage.elements.confirmPasswordInput().type(users.firstUser.veryStrongPassword)
        registerPage.elements.createAccountButton().should("be.visible").click()
        registerPage.elements.successMessage().should("be.visible").and("contain.text", SUCCESSFULY_CREATED_ACCOUNT_MESSAGE)
        cy.url().should('include', '/customer/account/')
    });
})