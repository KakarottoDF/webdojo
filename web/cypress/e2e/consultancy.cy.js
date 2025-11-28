describe('Formulário de Consultoria', () => {
    {
        it.only('Deve solicitar consultoria individual', () => {
            cy.start()
            cy.submitLoginForm('papito@webdojo.com', 'katana123')
/*
Neste primeiro exemplo, estou buscando a tag que faz sentido buscar, porque na tag não tem o data-cy para eu me posicionar melhor e nenhum id também no botão, então tenho que ir para as tags filhas para achar algo para me posicionar e assim que me posiciono, tenho que subir para o pai usando o parent que sobe somente uma posição na tag, aí eu teho que ficar dando parent até chegar na tag pai que é o button
*/
            // cy.contains('h4', 'Formulários')
            //     .parent()
            //     .parent()
            //     .parent()
            //     .should('be.visible')

/*
Porém eu posso simplesmente passar o elemento pai direto no contains que ele busca na sintaxe seginte do texto o elemento filho que está o texto e vai subindo automaticamente sem a necessidade de chamar o parent um monte de vezes
*/

            // cy.contains('button', 'Formulários')
            //     .should('be.visible')
            //     .click()
            
            // cy.contains('h1', 'Consultoria')
            //     .should('be.visible')

            cy.goTo('Formulários', 'Consultoria')

            //cy.get('#name').type('Fernando Papito')
            /*
            Quando não tem classe e nem id para achar um elemento do tipo type="text" no HTML, eu posso fazer o posicionamento do Cypress em cima de uma tag utilizando outros elementos, como o placeholder, por exemplo.
            Então lá no inspecionar mesmo você faz uma localização igual o XPath, mas você vai usar o seguinte:
            input[placeholder="Digite seu nome completo"], ou seja, primeiro o nome do elemento que vocÇE quer procurar, como o input, depois dentro das colchetes você coloca a propriedade dela, placeholder igual ao texto que está dentro da propriedade.
            Vai ficar no final algo do tipo como abaixo:
            cy.get('input[placeholder="Digite seu nome completo"]').type('Fernando Papito')
            */
            cy.get('input[placeholder="Digite seu nome completo"]').type('Fernando Papito')
            cy.get('input[placeholder="Digite seu email"]').type('papito@teste.com.br')
            /*
            Cuidado ao tentar se posicionar usando type="email", porque se tiver um outro campo falando pra confirmar o e-mail, vai dar ruim.
            O correto a se fazer usar o placeholder igual o exemplo que fizemos antes: cy.get('input[placeholder="Digite seu email"]').type('papito@teste.com.br').
            Lembrando quando colocar o placeholder tem que usar com aspas duplas senão buga o Cypress por conta da outra aspas simples.
            Além de usar o placeholder, eu ainda tenho que fazer a validação do campo com o value que tem lá no HTML quando inspeciono e coloco o valor normalmente lá. Pego lá e coloco na validação do should com o have.value e passso exatamente o valor que peguei lá no HTML como segue abaixo.
            E no type eu não uso a máscara porque o usuário não faz isso então pra isso que vou validar usando o should também.
            */

            cy.get('input[placeholder="(00) 00000-0000"]')
                .type('61 99294-4356')
                .should('have.value', '(61) 99294-4356')

            /*
            O select seleciona algo dentro de uma caixa de seleção, e tem que colocar exatamente o valor do que você quer selecionar para dar certo.
            */
            //cy.get('#consultancyType').select('In Company')
            /*
            Eu também posso utilizar o value do elemento para selecionar o que quero, é só colocar o nome do value ao invés do texto.
            Tmbém posso usar o valor do elemento Label do mesmo jeito
            */
            cy.get('#consultancyType').select('inCompany')

            /*
            Quando não tem o ID, uma outra forma é pegar o XPath para achar o elemento, por exemplo:
            //label[text()="Tipo de Consultoria"]/..//select
            Então só para fins didáticos você se posiciona lá no HTML com o XPath e cria o código em Cypress

            O find é para encontrar o elemnto select no HTML
            */

            cy.contains('label', 'Tipo de Consultoria')
              .parent()
              .find('select')
              .select('Individual')

        })
    }
})

describe('Formulário de Integração', () => {
    {
        it('Deve solicitar integração com os Correios', () => {
            cy.start()
            cy.submitLoginForm('papito@webdojo.com', 'katana123')

            cy.goTo('Integração', 'Consulta de CEP')
        })
    }
})