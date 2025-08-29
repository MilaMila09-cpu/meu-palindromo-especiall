function limparTexto(texto) {
    return texto.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function ehPalindromo(palavra) {
    const textoLimpo = limparTexto(palavra);
    const reverso = textoLimpo.split('').reverse().join('');
    return textoLimpo && textoLimpo === reverso;
}

function contarPalindromos(frase) {
    const palavras = frase.match(/\b[\w\'\-]+\b/g); // captura palavras, inclusive com apóstrofos e hífens
    let contador = 0;

    palavras.forEach(palavra => {
        if (ehPalindromo(palavra)) {
            contador++;
        }
    });

    return contador;
}

// Exemplo de uso:
const frase = "Madam, I’m Adam";
console.log("Palíndromos encontrados:", contarPalindromos(frase));
