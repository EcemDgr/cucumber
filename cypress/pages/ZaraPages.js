class ZaraHomePage {
  visit() {
    cy.visit('https://www.zara.com/tr/');
  }

  rejectCookies() {
    cy.get('#onetrust-reject-all-handler').click();
  }

  openHamburgerMenu() {
    cy.get('.layout-open-menu-base').should('be.visible').click();
  }

  selectWomenCategory() {
    cy.contains('KADIN').click();
  }
}

export default ZaraHomePage;


/*
cy.get('#onetrust-reject-all-handler')
cy.get('.layout-open-menu-base').should('be.visible').click()
cy.contains('.layout-categories-category-name', 'KADIN')
cy.contains('TİŞÖRT').scrollIntoView().should('be.visible').click()
cy.contains('İNTERLOK KISA KOLLU T-SHIRT').scrollIntoView().should('be.visible').click()
cy.contains('.size-selector-sizes-size__button', 'S').click()
cy.contains('Ekle').should('be.enabled').click()
cy.contains('Sepetinize eklendi').should('be.visible')

cy.get('#onetrust-reject-all-handler').click()

cy.contains('KADIN').click()
cy.contains('TİŞÖRT').scrollIntoView().click()

cy.contains('İNTERLOK KISA KOLLU T-SHIRT')
  .scrollIntoView()
  .click()

cy.contains('.size-selector-sizes-size__button', 'S')
  .should('not.have.attr', 'disabled')
  .click()

cy.contains('Sepete ekle')
  .should('be.enabled')
  .click()

cy.contains('Alisveris sepetini gör')
  .should('be.visible')
  .click()

cy.contains('Devam et').first().click()
cy.contains('Misafir olarak devam et').should('be.visible').click()
cy.contains('Ödeme').should('be.visible')
cy.contains('Devam et')
  .should('be.enabled')

cy.get('input[name="firstName"]').type('Test')
cy.get('input[name="lastName"]').type('User')
cy.get('input[name="address"]').type('Test Mahallesi 123')
cy.get('input[name="cardNumber"]').should('be.visible')
cy.get('input[name="expiryDate"]').should('be.visible')
cy.get('input[name="cvv"]').should('be.visible')
cy.contains('Devam').should('be.enabled')
*/
