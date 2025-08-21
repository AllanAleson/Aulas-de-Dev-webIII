function geraArrayDeURL(arrayLinks) {
    return arrayLinks.map(objetolink => Object.values(objetolink).join());
}

function validaURL(arrayLinks) {
    return geraArrayDeURL(arrayLinks);

}

export default validaURL;