const numeros = [1, 2, 2, 3, 3, 4, 5, 5];
const numerosUnicos = []; // vai armazenar uma vez cada elemento

for (let i = 0; i < numeros.length; i++) {
    if(!numerosUnicos.includes(numeros[i])) {
        // entro no if se o numero nao existir no array
        numerosUnicos.push(numeros[i]);
    }
}

console.log(numerosUnicos)
console.log("Numeros unicos:" + numerosUnicos.length);