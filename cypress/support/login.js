import userData from '../fixtures/userdata.json'

Cypress.Commands.add('login', (email, password) => {
  cy.visit('https://testzootopia.loremipsum.ge/ka')

  cy.contains("შესვლა").click({force: true})
  cy.get('[name="login_email"]').type(userData.email)
  cy.get('[name="login_password"]').type(userData.password)
  cy.get('[class="form-button"]').click({multiple: true})

})