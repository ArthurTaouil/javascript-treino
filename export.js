export const produto = {
    "nome": "lapis",
    "preco": 10,
    "disponivel": false 
}

export function exibeProduto (produto) {
    console.log(`${produto.nome} custa ${produto.preco} reais`);
}