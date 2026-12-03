// ---------------------------------------------------------------------------
// 647. Palindromic Substrings
// https://leetcode.com/problems/palindromic-substrings/
//
// Versão em TypeScript de palindromic_substrings.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n²)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    countSubstrings(s: string): number {
        let totalPalindromos = 0;

        for (let centro = 0; centro < s.length; centro++) {
            const centros: [number, number][] = [[centro, centro], [centro, centro + 1]];
            for (let [esquerda, direita] of centros) {
                while (esquerda >= 0 && direita < s.length && s[esquerda] === s[direita]) {
                    totalPalindromos += 1;
                    esquerda -= 1;
                    direita += 1;
                }
            }
        }

        return totalPalindromos;
    }
}
