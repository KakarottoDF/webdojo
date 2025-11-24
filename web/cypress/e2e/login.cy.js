/*
O describe serve para agrupar um conjunto de testes automatizados. Então abaixo estou agrupando um conjunto de testes de Login.
Separado por vírgula e o () significa uma função depois faço um => que em seguida vem o início e final de chaves que é o corpo dessa função que está sem parâmetro.
*/
/*
O it é uma função que implementa um teste automatizado.
*/
describe('Login', () => {
  /*
  O viewport configura o tamanho da tela que ficará no Cypress
  */
  it('Deve logar com sucesso', () => {
    cy.viewport(1440, 900)
    cy.visit('http://localhost:3000')

    /*
    O get serve para buscar um elemento.
    Esse #email é porque tem um id de nome email na tag, portanto o cypress busca exatamente essa tag com este id. A mesma coisa para o password.
    O type serve para preencher exatamente o campo email e password. E só pode utilizar o type para elementos que tenha entrada de dados.
    */
    cy.get('#email').type('papito@webdojo.com')
    cy.get('#password').type('katana123')

    /*
    O Cypress não funciona com XPath. Não existe suporte, por isso não funciona e não é necessário uma vez que temos o contains que busca o elemento pra gente.

    */
    /*
    O contains serve exatamente para localizar algo na tela/ buscar um elemento em específico, por exemplo, um botão.
    A sintaxe é contains('o que você quer buscar', 'texto que essa coisa que você quer buscar contém na tela')
    O click serve exatamente para clicar em alguma coisa
    */
    cy.contains('button', 'Entrar').click()
    // O wait serve para esperar alguns segundos
    //cy.wait(3000)

    /*
    A propriedade data-cy é feita pelo desenvolvedor para facilitar o fluxo de automação. O DEV coloca essa propiedade para facilitar o processo de automação.
    O data-cy também é uma propriedade EXCLUSIVA para testes em Cypress e que facilita muita na aplicação de testes web.
    E a sintaxe é sempre colocar aspas simples seguida de abertura e fechamento de colchetes e dentro dos colchetes o data-cy="nomedoelemento". Desta forma: '[data-cy="user-name"]'
    O should é uma expectativa do que deveria acontecer, por exexmplo do elemneto estar visível: should('be.visible')
    Desta forma o Cypress GARANTE que o elemneto está visível com o ASSERT e a expectativa vem logo em seguida.
    O and é um ALIAS do should, ou seja, pra ficar melhor explicado na hora de fazer o should, pois tem o mesmo efeito.
    O have.text diz que contem o seguinte texto e logo em seguida você coloca que texto deve conter
    E logo em seguida no teste tem uma verificação deste conteúdo com um ASSERT
    */
    cy.get('[data-cy="user-name"]')
      .should('be.visible')
      .and('have.text', 'Fernando Papito')

    cy.get('[data-cy="welcome-message"]')
      .should('be.visible')
      .and('have.text', 'Olá QA, esse é o seu Dojo para aprender Automação de Testes.')
  })

/*
O only executa somente o pedaço do códico que queremos
*/
   it/*.only*/('Não deve logar com senha inválida', () => {
    cy.start()

    cy.submitLoginForm('papito@webdojo.com', 'katana321')

    cy.contains('Acesso negado! Tente novamente.')
      .should('be.visible')
    
    // cy.get('li')
    //   .should('be.visible')
    //   .and('have.text', 'Acesso negado! Tente novamente.')

  })

  it('Não deve logar com email não cadastrado', () => {
    cy.start()

    cy.submitLoginForm('404@webdojo.com', 'katana321')

    cy.contains('Acesso negado! Tente novamente.')
      .should('be.visible')
    
  })
})