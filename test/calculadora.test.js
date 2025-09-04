const {somarDoisNumeros} = require('../src/calculadora.js')
const {expect} = require('chai')

describe('Teste de função soma da calculadora', function (){

    it('Ao somar dois números zero a função deve retornar zero', function(){
        
        // Geração de resultado
        const resultadoOperacao = somarDoisNumeros(0,0)

        // Verificando se o valor é o esperado
        expect(resultadoOperacao).to.equal(0)

    })

    it('Ao somar dois números negativos o resultado deve ser negativo', function(){

        // Geração de resultado
        const resultadoOperacao = somarDoisNumeros(-25, -18)

        // Verificando se o valor é o esperado
        expect(resultadoOperacao).to.equal(-43)
    })

})