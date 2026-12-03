// ---------------------------------------------------------------------------
// 17. Letter Combinations of a Phone Number
// https://leetcode.com/problems/letter-combinations-of-a-phone-number/
//
// Versão em TypeScript de letter_combinations_of_a_phone_number.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário vira Record<string, string>;
// "".join(letras_atuais) vira letrasAtuais.join("").
//
// Tempo: O(n * 4^n)   (n = qtd. de dígitos; até 4 letras por dígito)
// Espaço: combinacoesDeLetras: O(n^2) (n frames com strings de até n
//         chars); combinacoesDeLetrasOtimizada: O(n) (sem contar a saída)
// ---------------------------------------------------------------------------
export function combinacoesDeLetras(digitos: string): string[] {
    if (digitos.length === 0) {
        return [];
    }

    const mapaDigitoParaLetras: Record<string, string> = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
    };

    const resultado: string[] = [];

    function backtrack(indiceDigito: number, combinacaoAtual: string): void {
        // Já formamos uma combinação do tamanho da entrada -> salva
        if (indiceDigito === digitos.length) {
            resultado.push(combinacaoAtual);
            return;
        }

        const digitoAtual = digitos[indiceDigito];
        const letrasPossiveis = mapaDigitoParaLetras[digitoAtual];

        for (const letra of letrasPossiveis) {
            backtrack(indiceDigito + 1, combinacaoAtual + letra);
        }
    }

    backtrack(0, "");
    return resultado;
}

export function combinacoesDeLetrasOtimizada(digitos: string): string[] {
    if (digitos.length === 0) {
        return [];
    }

    const mapaDigitoParaLetras: Record<string, string> = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
    };

    const resultado: string[] = [];
    const letrasAtuais: string[] = []; // combinação parcial compartilhada por toda a recursão

    function backtrack(indiceDigito: number): void {
        // Já formamos uma combinação do tamanho da entrada -> gera a string
        if (indiceDigito === digitos.length) {
            resultado.push(letrasAtuais.join(""));
            return;
        }

        for (const letra of mapaDigitoParaLetras[digitos[indiceDigito]]) {
            letrasAtuais.push(letra); // escolhe
            backtrack(indiceDigito + 1); // explora
            letrasAtuais.pop(); // desfaz a escolha
        }
    }

    backtrack(0);
    return resultado;
}
