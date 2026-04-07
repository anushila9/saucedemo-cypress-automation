describe('Sauce Demo - Login & Cart Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('should login with valid credentials', () => {
    cy.get('#user-name').type('standard_user', { delay: 80 });
    cy.get('#password').type('secret_sauce', { delay: 80 });
    cy.get('#login-button').click();

    cy.url().should('include', '/inventory.html');
    cy.contains('Products').should('be.visible');
  });

  it('should show error with invalid credentials', () => {
    cy.get('#user-name').type('standard_user', { delay: 80 });
    cy.get('#password').type('wrongpassword', { delay: 80 });
    cy.get('#login-button').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match');
  });

  it('should display products after successful login', () => {
    cy.get('#user-name').type('standard_user', { delay: 80 });
    cy.get('#password').type('secret_sauce', { delay: 80 });
    cy.get('#login-button').click();

    cy.contains('Products').should('be.visible');
    cy.get('.inventory_item').should('have.length.greaterThan', 0);
  });

  it('should add a product to the cart', () => {
    cy.get('#user-name').type('standard_user', { delay: 80 });
    cy.get('#password').type('secret_sauce', { delay: 80 });
    cy.get('#login-button').click();

    cy.get('.inventory_item').first()
      .find('button')
      .contains('Add to cart')
      .click();

    cy.get('.shopping_cart_badge')
      .should('be.visible')
      .and('have.text', '1');
  });

  it('should navigate to cart and verify added item', () => {
    cy.get('#user-name').type('standard_user', { delay: 80 });
    cy.get('#password').type('secret_sauce', { delay: 80 });
    cy.get('#login-button').click();

    cy.get('.inventory_item').first()
      .find('button')
      .contains('Add to cart')
      .click();

    cy.get('.shopping_cart_link').click();

    cy.url().should('include', '/cart.html');
    cy.get('.cart_item').should('have.length.greaterThan', 0);
  });

  it('should remove item from cart', () => {
    cy.get('#user-name').type('standard_user', { delay: 80 });
    cy.get('#password').type('secret_sauce', { delay: 80 });
    cy.get('#login-button').click();

    cy.get('.inventory_item').first()
      .find('button')
      .contains('Add to cart')
      .click();

    cy.get('.shopping_cart_link').click();

    cy.get('.cart_button').contains('Remove').click();

    cy.get('.cart_item').should('not.exist');
  });

});