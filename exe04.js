const pessoas = [
    {
        nome: "Jaison",
        idade: 30,
        cidade: "São Paulo"
    },
    {
        nome: "Maria",
        idade: 25,
        cidade: "Rio de Janeiro"
    },
    {
        nome: "Pedro",
        idade: 35,
        cidade: "Belo Horizonte"
    }
];

// itero em cada elemento do array
for (let i = 0; i < pessoas.length; i++) {
    // verifico se a idade da pessoa é maior ou igual a 30
    if (pessoas[i].idade >= 30) {
        // se for, imprimo o nome da pessoa
        console.log(pessoas[i].nome);
    }
}