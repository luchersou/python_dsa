// ---------------------------------------------------------------------------
// 5. Longest Palindromic Substring
// https://leetcode.com/problems/longest-palindromic-substring/
//
// Versão em TypeScript de longest_palindromic_substring.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n²)
// Espaço: O(1)   (sem contar a string retornada)
// ---------------------------------------------------------------------------

export class Solucao {
    longestPalindrome(s: string): string {
        let inicioMelhor = 0;
        let tamanhoMelhor = 0;

        for (let centro = 0; centro < s.length; centro++) {
            const centros: [number, number][] = [[centro, centro], [centro, centro + 1]];
            for (let [esquerda, direita] of centros) {
                while (esquerda >= 0 && direita < s.length && s[esquerda] === s[direita]) {
                    esquerda -= 1;
                    direita += 1;
                }

                // Saímos do laço um passo além do palíndromo válido
                const tamanhoAtual = direita - esquerda - 1;
                if (tamanhoAtual > tamanhoMelhor) {
                    tamanhoMelhor = tamanhoAtual;
                    inicioMelhor = esquerda + 1;
                }
            }
        }

        return s.slice(inicioMelhor, inicioMelhor + tamanhoMelhor);
    }
}
