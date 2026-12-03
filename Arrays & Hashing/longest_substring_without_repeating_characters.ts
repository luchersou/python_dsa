// ---------------------------------------------------------------------------
// 3. Longest Substring Without Repeating Characters
// https://leetcode.com/problems/longest-substring-without-repeating-characters/
//
// Versão em TypeScript de longest_substring_without_repeating_characters.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(min(n, tamanho do alfabeto))
// ---------------------------------------------------------------------------

export function lengthOfLongestSubstring(s: string): number {
    const ultimaPosicao = new Map<string, number>();
    let inicioJanela = 0;
    let maiorTamanho = 0;

    for (let posicao = 0; posicao < s.length; posicao++) {
        const caractere = s[posicao];
        const vistoEm = ultimaPosicao.get(caractere);

        if (vistoEm !== undefined && vistoEm >= inicioJanela) {
            inicioJanela = vistoEm + 1;
        }

        ultimaPosicao.set(caractere, posicao);
        maiorTamanho = Math.max(maiorTamanho, posicao - inicioJanela + 1);
    }

    return maiorTamanho;
}
