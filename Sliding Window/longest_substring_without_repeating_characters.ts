// ---------------------------------------------------------------------------
// 3. Longest Substring Without Repeating Characters
// https://leetcode.com/problems/longest-substring-without-repeating-characters/
//
// Versão em TypeScript de longest_substring_without_repeating_characters.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(min(n, k))   (k = tamanho do alfabeto)
// ---------------------------------------------------------------------------
export function lengthOfLongestSubstring(s: string): number {
    const caracteresNaJanela = new Set<string>();
    let esquerda = 0;
    let maiorTamanho = 0;

    for (let direita = 0; direita < s.length; direita++) {
        // Enquanto o caractere atual já estiver na janela, encolhe pela esquerda
        while (caracteresNaJanela.has(s[direita])) {
            caracteresNaJanela.delete(s[esquerda]);
            esquerda += 1;
        }

        caracteresNaJanela.add(s[direita]);
        const tamanhoAtual = direita - esquerda + 1;
        maiorTamanho = Math.max(maiorTamanho, tamanhoAtual);
    }

    return maiorTamanho;
}
