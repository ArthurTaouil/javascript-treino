/*
uma função async com try/catch fazendo fetch
("[https://brasilapi.com.br/api/feriados/v1/2026]
(https://brasilapi.com.br/api/feriados/v1/2026)"), 
convertendo com await res.json() e dando console.log 
no tamanho do array (dados.length).
*/

async function fetchDados() {

    try{
        const resposta = await fetch("https://brasilapi.com.br/api/feriados/v1/2026");

        if(!resposta.ok){
            throw new Error("Nao foi possivel buscar o recurso")
        }

        const dados = await resposta.json();
        console.log(dados);   
        console.log(`Quantidade de feriados extraidos: ${dados.length}`);
    }
    catch(error){
        console.error(error);
    }
}

fetchDados();