//criar o dir do projeto: c:\DSIII\250820-webserver2
//vincular o dir no VScode.
//WebServer2 -> NPM -> node packeage manager: https:\\www.npmjs.com
//npm init -y
//npm install chalk --save
//npm install express --save
//fs: fs.readfile(<file>, <encoding>, <callback>)
//function callback(err, data)
//function callback(_, data) ##caso nao queira tratar erro

import fs from 'fs';
import chalk from 'chalk';

function extraiLinks(msg) {
    const regex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/gm;
    const arrayLinks = [];
    let temp;
    while ((temp = regex.exec(msg)) !== null) {
        arrayLinks.push({
            texto: temp[1],
            url: temp[2]
        });
    }
    return arrayLinks;
}

function trataerro(erro) {
    throw new Error(chalk.bgRedBright.black(erro.code, "erro detectado..."));
}

async function pegaArquivo(caminhoDoArquivo) {
    const encoding = 'utf-8';
    try {
        const texto = await fs.promises.readFile(caminhoDoArquivo, encoding);
        // Agora retorna objetos com texto e url
        return extraiLinks(texto);
    } catch (erro) {
        trataerro(erro);
    }
}

export default pegaArquivo;

/* call back
 pegaArquivo(caminhoDoArquivo) {

    const encoding = 'utf-8';
    fs.readFile(caminhoDoArquivo, encoding, (erro,texto) => {
        if(erro){
            trataerro(erro);
        }
        console.log(chalk.green(texto));
    })
}  */
/* promises
function pegaArquivo(caminhoDoArquivo) {
    const encoding = 'utf-8';
    fs.promises
        .readFile(caminhoDoArquivo, encoding)
        .then((texto) => console.log(chalk.green(texto)))
        .catch((erro) => trataerro(erro));
} */

/*pegaArquivo('./arquivos/Texto.md');
*/
