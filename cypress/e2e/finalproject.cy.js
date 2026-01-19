import userData from '../fixtures/userdata.json'

describe('template spec', () => {
  beforeEach(() => {
    cy.visit('https://testzootopia.loremipsum.ge/ka')
    cy.contains("ზოოტოპია").should('be.visible')
    
  })

it('Register User', () => {
    
    cy.contains("შესვლა").click({force: true})
    cy.contains("გაიარეთ რეგისტრაცია").click({force: true})
    cy.get('[name="first_name"]').type(userData.name)
    cy.get('[name="reg_email"]').type(userData.email)
    cy.get('[name="personal_id"]').type(userData.id)
    cy.get('[name="phone"]').type(userData.number)
    cy.get('[name="reg_password"]').type(userData.password)
    cy.get('[name="reg_password_confirmation"]').type(userData.password)
    cy.contains("ვეთანხმები წესებსა და პირობებს").click({force: true})
    cy.get('[class="regsub"]').click()
    cy.contains("წარმატებით გაიარეთ რეგისტრაცია").should('be.visible')

  })


it('Login', () => {
    
    cy.login("username", "password")
    cy.contains("პროფილი").should('be.visible')
  })


it('Registration nonvalid email', () => {
    
    cy.contains("შესვლა").click({force: true})
    cy.contains("გაიარეთ რეგისტრაცია").click({force: true})
    cy.get('[name="first_name"]').type(userData.name)
    cy.get('[name="reg_email"]').type(userData.nonvalid_email)
    cy.get('[name="personal_id"]').type(userData.id)
    cy.get('[name="phone"]').type(userData.number)
    cy.get('[name="reg_password"]').type(userData.password)
    cy.get('[name="reg_password_confirmation"]').type(userData.password)
    cy.contains("ვეთანხმები წესებსა და პირობებს").click({force: true})
    cy.get('[class="regsub"]').click()
    cy.get('[class="alert"]').should('be.visible')
  })


  it('add item in cart', () => {
    
    cy.contains("პროდუქციის ნახვა").click({force: true})
    cy.get('[data-id="1537"]').click()
    cy.get('[data-id="1537"]').should('have.css', 'background-color','rgb(245, 98, 31)')
    cy.get('[id="cart-items-count"]').should('have.length', '2') 

  })


    it('increase quantity of item in cart', () => {
    
    cy.contains("პროდუქციის ნახვა").click({force: true})
    cy.get('[data-id="1537"]').click()
    cy.contains("კალათა").click({force: true})
    cy.get('[class="plus change-qty-by-one"]').click()
    cy.get('[readonly="readonly"]').should('have.value', '2')

  

   })






}) 