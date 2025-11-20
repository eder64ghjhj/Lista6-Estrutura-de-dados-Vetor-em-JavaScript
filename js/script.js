const botao01 = document.querySelector("#botao01")
const botao02 = document.querySelector("#botao02")
const botao03 = document.querySelector("#botao03")
const botao04 = document.querySelector("#botao04")
const botao05 = document.querySelector("#botao05")
const botao06 = document.querySelector("#botao06")
const botao07 = document.querySelector("#botao07")
const botao08 = document.querySelector("#botao08")
const botao09 = document.querySelector("#botao09")
const botao10 = document.querySelector("#botao10")
const botao11 = document.querySelector("#botao11")
const botao12 = document.querySelector("#botao12")
const botao13 = document.querySelector("#botao13")
const botao14 = document.querySelector("#botao14")
const botao15 = document.querySelector("#botao15")
const res = document.querySelector('.res')

function limparDiv() {
    res.innerHTML = ""
}

const exercicio01 = botao01.addEventListener('click', () => {

    limparDiv()

    /* Faça um programa que leia 5 números inteiros e exiba-os na ordem inversa em que foram digitados. */

    let numeros = []
    let numeroInverso = []
    const totalNumeros = 5

    for (let i = 1; i <= 5; i++) {

        let numero = parseInt(prompt(`Digite o ${i}° número: `))
        numeros.push(numero)

    }

    for (let a = (totalNumeros - 1); a >= 0; a--) {
        numeroInverso.push(numeros[a])
    }

    res.innerHTML = `Sua ordem inversa é ${numeroInverso}`
})

const exercicio02 = botao02.addEventListener('click', () => {

    limparDiv()

    /* Escreva um programa que leia 10 números inteiros e exiba a soma deles. */

    let numeros = []
    let soma = 0

    for (let i = 1; i <= 10; i++) {

        let numero = parseInt(prompt(`Digite o ${i}° número: `))
        numeros.push(numero)
    }

    for (let a = 0; a < numeros.length; a++) {
        soma += numeros[a]
    }

    res.innerHTML = `A soma dos números é ${soma}`
})

const exercicio03 = botao03.addEventListener('click', () => {

    limparDiv()

    /* Crie um programa que leia 7 números inteiros e exiba a média aritmética dos valores lidos. */

    let numeros = []
    let soma = 0
    const totalNumeros = 7

    for (let i = 1; i <= 7; i++) {

        let numero = parseInt(prompt(`Digite o ${i}° número: `))
        numeros.push(numero)
    }

    for (let a = 0; a < numeros.length; a++) {
        soma += numeros[a]
    }

    let media = soma / totalNumeros

    res.innerHTML = `A média aritmética dos números digitados é ${media}`
})

const exercicio04 = botao04.addEventListener('click', () => {

    limparDiv()

    /* Faça um programa que leia 5 números inteiros e exiba quantos deles são pares.*/

    let numeros = []
    let contadoraPares = 0

    for (let i = 1; i <= 5; i++) {

        let numero = parseInt(prompt(`Digite o ${i}° número: `))
        numeros.push(numero)
    }

    for (let a = 0; a < numeros.length; a++) {
        if (numeros[a] % 2 == 0) {
            contadoraPares++
        }
    }

    res.innerHTML = `A quantidade de números pares é ${contadoraPares}`
})

const exercicio05 = botao05.addEventListener('click', () => {

    limparDiv()

    /* Escreva um programa que leia 5 números inteiros e exiba o maior e o menor valor digitado. */

    let numeros = []
    let contadoraPares = 0

    for (let i = 1; i <= 5; i++) {

        let numero = parseInt(prompt(`Digite o ${i}° número: `))
        numeros.push(numero)
    }

    let numeroMaior = numeros[0]
    let numeroMenor = numeros[0]

    for (let a = 0; a < numeros.length; a++) {
        if (numeros[a] % 2 == 0) {
            contadoraPares++
        }

        if (numeroMaior < numeros[a]) {
            numeroMaior = numeros[a]
        }

        if (numeroMenor > numeros[a]) {
            numeroMenor = numeros[a]
        }

    }

    res.innerHTML = `Número maior é ${numeroMaior} e número menor é ${numeroMenor}`
})

const exercicio06 = botao06.addEventListener('click', () => {

    limparDiv()

    /* Crie um programa que leia 10 números inteiros e exiba-os em ordem crescente. */

    let numeros = []


    for (let i = 1; i <= 10; i++) {

        let numero = parseInt(prompt(`Digite o ${i}° número: `))
        numeros.push(numero)
    }

    for (let a = 0; a < numeros.length; a++) {

        for (let teste = 0; teste < numeros.length; teste++) {

            numeros.sort((a, b) => a - b)

        }
    }

    res.innerHTML = `Ordem crescente é ${numeros}`

})

const exercicio07 = botao07.addEventListener('click', () => {

    limparDiv()

    /* Faça um programa que leia 10 números inteiros e exiba quantos deles são positivos.*/

    let numeros = []
    let contadoraPositivo = 0


    for (let i = 0; i < 10; i++) {

        let numero = parseInt(prompt(`Digite o ${i + 1}° número: `))
        numeros.push(numero)

        if (numeros[i] >= 0) {
            contadoraPositivo++
        }
    }

    res.innerHTML = `${contadoraPositivo} são positivos.`

})

const exercicio08 = botao08.addEventListener('click', () => {

    limparDiv()

    /* Escreva um programa que leia 5 números inteiros e calcule a média dos valores pares e a média dos valores ímpares.*/

    let numeros = []
    let contadoraPares = 0
    let contadoraImpares = 0
    let somaPares = 0
    let somaImpares = 0


    for (let i = 0; i < 5; i++) {

        let numero = parseInt(prompt(`Digite o ${i + 1}° número: `))
        numeros.push(numero)

        if (numeros[i] % 2 == 0) {
            contadoraPares++
            somaPares += numeros[i]
        }

        else {
            contadoraImpares++
            somaImpares += numeros[i]
        }
    }

    let mediaPares = 0
    let mediaImpares = 0

    if (contadoraPares > 0) {
        mediaPares = somaPares / contadoraPares
    }

    if (contadoraImpares > 0) {
        mediaImpares = somaImpares / contadoraImpares
    }

    res.innerHTML = `Média números pares é ${mediaPares} e números ímpares é ${mediaImpares}`

})

const exercicio09 = botao09.addEventListener('click', () => {

    limparDiv()

    /* Crie um programa que leia 10 números inteiros e exiba a quantidade de números positivos e a quantidade de números negativos.*/

    let numeros = []
    let contadoraNegativos = 0
    let contadoraPositivos = 0
    
    for (let i = 0; i < 10; i++) {

        let numero = parseInt(prompt(`Digite o ${i + 1}° número: `))
        numeros.push(numero)

        if (numeros[i] > 0) {
            contadoraPositivos++
        }

        if (numeros[i] < 0){
            contadoraNegativos++
        }
    }

    res.innerHTML = `A quantidade de número positivo é ${contadoraPositivos} e número negativos é ${contadoraNegativos}`

})

const exercicio10 = botao10.addEventListener('click', () => {

    limparDiv()

    /* Faça um programa que leia 5 números inteiros e verifique se algum deles é igual a zero.*/

    let numeros = []
    let contadoraIgualZero = 0
    
    for (let i = 0; i < 5; i++) {

        let numero = parseInt(prompt(`Digite o ${i + 1}° número: `))
        numeros.push(numero)

        if (numeros[i]== 0) {
            contadoraIgualZero++
        }

    }

    res.innerHTML = `A quantidade de número igual a zero é ${contadoraIgualZero}`

})

const exercicio11 = botao11.addEventListener('click', () => {

    limparDiv()

    /* Escreva um programa que leia 10 números inteiros e exiba a soma dos valores positivos e a soma dos valores negativos.*/

    let numeros = []
    let somaPositivo = 0
    let somaNegativo = 0
    
    for (let i = 0; i < 10; i++) {

        let numero = parseInt(prompt(`Digite o ${i + 1}° número: `))
        numeros.push(numero)

        if (numeros[i] > 0) {
            somaPositivo += numeros[i]
        }

        else if(numeros[i] < 0){
            somaNegativo += numeros[i]
        }

    }

    res.innerHTML = `A soma dos números positivos é ${somaPositivo} e números negativos é ${somaNegativo}`

})

const exercicio12 = botao12.addEventListener('click', () => {

    limparDiv()

    /* Crie um programa que leia 5 números inteiros e exiba-os em ordem decrescente.*/

    let numeros = []
    
    for (let i = 0; i < 5; i++) {

        let numero = parseInt(prompt(`Digite o ${i + 1}° número: `))
        numeros.push(numero)
    
    }

    numeros.sort((a, b) => a - b)


    res.innerHTML = `Ordem crescente - ${numeros}`

})

const exercicio13 = botao13.addEventListener('click', () => {

    limparDiv()

    /* Faça um programa que leia 10 números inteiros e exiba quantos deles estão no intervalo de 10 a 50. */

    let numeros = []
    let contadoraNumerosDe10a50 = 0
    
    for (let i = 0; i < 10; i++) {

        let numero = parseInt(prompt(`Digite o ${i + 1}° número: `))
        numeros.push(numero)
    
        if(numeros[i] >= 10 && numeros[i] <= 50){

            contadoraNumerosDe10a50++
        }
    }

    res.innerHTML = `Quantidade de números entre 10 a 50 é ${contadoraNumerosDe10a50}`

})

const exercicio14 = botao14.addEventListener('click', () => {

    limparDiv()

    /* Escreva um programa que leia 7 números inteiros e exiba apenas os números pares. */

    let numeros = []
    let contadoraPares = 0
    
    for (let i = 0; i < 7; i++) {

        let numero = parseInt(prompt(`Digite o ${i + 1}° número: `))
        numeros.push(numero)
    
        if(numeros[i] % 2 == 0){

            contadoraPares++
        }
    }

    res.innerHTML = `Quantidade de números pares é ${contadoraPares}`

})

const exercicio15 = botao15.addEventListener('click', () => {

    limparDiv()

    /* Crie um programa que leia 5 nomes e exiba-os em ordem alfabética.. */

    let nomes = []
    
    for (let i = 0; i < 5; i++) {

        let nome = prompt(`Digite o ${i + 1}° nome: `)
        nomes.push(nome)

    }

    nomes.sort()

    res.innerHTML = `Nomes em ordem alfabética é ${nomes}`

})



