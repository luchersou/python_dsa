// ---------------------------------------------------------------------------
// 125. Valid Palindrome
// https://leetcode.com/problems/valid-palindrome/
//
// Versão em TypeScript de valid_palindrome.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: não existe str.isalnum(); a função
// auxiliar ehAlfanumerico testa com a regex /^[a-z0-9]$/i, que cobre o
// ASCII imprimível pedido no problema (o isalnum do Python também aceita
// letras e dígitos Unicode, como "é").
//
// Tempo: O(n)
// Espaço: isPalindrome: O(n) para a lista filtrada;
//         isPalindromeOtimizado: O(1)
// ---------------------------------------------------------------------------

function ehAlfanumerico(c: string): boolean {
    return /^[a-z0-9]$/i.test(c);
}

export function isPalindrome(s: string): boolean {
    // Mantém só letras e números, tudo em minúsculo
    const limpo: string[] = [...s].filter(ehAlfanumerico).map((c) => c.toLowerCase());

    let esquerda = 0;
    let direita = limpo.length - 1;

    while (esquerda < direita) {
        if (limpo[esquerda] !== limpo[direita]) {
            return false;
        }
        esquerda++;
        direita--;
    }

    return true;
}

export function isPalindromeOtimizado(s: string): boolean {
    let esquerda = 0;
    let direita = s.length - 1;

    while (esquerda < direita) {
        // Pula o que não é letra nem número, dos dois lados
        if (!ehAlfanumerico(s[esquerda])) {
            esquerda++;
        } else if (!ehAlfanumerico(s[direita])) {
            direita--;
        } else {
            if (s[esquerda].toLowerCase() !== s[direita].toLowerCase()) {
                return false;
            }
            esquerda++;
            direita--;
        }
    }

    return true;
}
