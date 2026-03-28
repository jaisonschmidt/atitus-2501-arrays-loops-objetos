// crie um array com produtos
// cada produto deve ter um nome, preço e quantidade
const produtos = [
    { nome: 'Notebook', preco: 3000, quantidade: 3 },
    { nome: 'Mouse', preco: 100, quantidade: 5 },
    { nome: 'Teclado', preco: 200, quantidade: 2 }
];

// acumulador para o valor total do carrinho
let valorTotalCarrinho = 0;

// Exiba o valor total por produto (preço * quantidade)
for (let i = 0; i < produtos.length; i++) {
    // aqui temos os dados de cada produto
    const valorTotal = produtos[i].preco * produtos[i].quantidade;
    // calcula valor total do carrinho
    valorTotalCarrinho += valorTotal;
    console.log(produtos[i].nome, valorTotal);
}

// Exiba o valor total deste carrinho de compras
console.log('Valor total do carrinho: ', valorTotalCarrinho);