// adicionar objetos
const mochila = {
    "dono":"Lucas",
    "capacidadeLitros":28,
    "impermeavel":true,
    "itens":['caderno', 'garrafa', 'carregador']
}

// pegar valores do objeto

console.log(mochila.dono, mochila.capacidadeLitros); // retorna o nome do dono e a capacidade da mochila

/* adicionar propriedades dentro de um objeto e pegar valores do objeto com 
colchetes (necessario quando a propriedade tiver espaços) e com variaveis */

const dono = 'dono';
mochila['teste teste'] = 1;

console.log(mochila[dono], mochila['teste teste']);

// atualizar valores
mochila.dono = 'Ricardo'

// objetos complexos 

const casa = {
  "comodos": {
    "sala": {
      "tv polegadas": 55,
      "luz ligada": true,
      "itens": [
        "controle remoto",
        "manta"
      ]
    },
    "cozinha": {
      "geladeira aberta": false,
      "itens": {
        "alimentos estragados": [
            "banana",
            "pessego"
        ],
        "eletronicos": [
            "cafeteira",
            "fruteira"
      ],
    }
    }
  },
  "area externa": {
    "portao travado": true,
    "sensores": {
      "porta frente": "fechada",
      "garagem": "aberta"
    }
  }
};

// console log avançado
console.log(casa.comodos.cozinha.itens['alimentos estragados'][1]); // retorna pessego
