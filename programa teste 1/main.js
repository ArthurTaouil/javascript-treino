/* 
Crie um array com 3 objetos (tipo usuários ou tarefas com nome e ativo:
 true/false), filtre só os ativo: true com .filter() e gere só os nomes 
 com .map(). Rode node teste.js até imprimir
*/

import {usuarios} from "./dados.js";

const ativo = usuarios.filter((usuario) => usuario.ativo === true); // cria uma array filtrada
const nomes = ativo.map((usuario) => usuario.nome); // mapeia um novo array transformando cada usuário no seu nome

console.log(nomes);