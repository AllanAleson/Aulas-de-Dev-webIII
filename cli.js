/*
Para rodar o código no CMD:

Abra o CMD e navegue até a pasta do projeto: (vai depender de onde esta um exemplo a baixo)
cd C:\DSM\DSIII\250820-webserver2

Execute o script diretamente com Node.js:
node cli.js ./arquivos/Texto.md

Ou, se quiser validar:
node cli.js ./arquivos/Texto.md validar

Ou use o comando do npm (caso tenha configurado no package.json):
npm run cli

*/

import pegaArquivo from "./app.js";
import chalk from "chalk";
import validaURL from "./http-validacao.js"; 

// Recebe o caminho do arquivo como argumento
const caminho = process.argv;

async function processaTexto(caminhoDoArquivo) {
    const resultados = await pegaArquivo(caminhoDoArquivo[2]);
    if(caminho[3] === 'validar'){
    console.log(chalk.bgGreen.black("Lista de links validados:"), validaURL(resultados));
    }else{
        console.log(chalk.bgBlueBright.black('lista de links:'), resultados);
    }    
}

processaTexto(caminho);