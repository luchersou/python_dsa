// ---------------------------------------------------------------------------
// 424. Longest Repeating Character Replacement
// https://leetcode.com/problems/longest-repeating-character-replacement/
//
// Versão em TypeScript de longest_repeating_character_replacement.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Counter vira Map<string, number> com
// get-or-default explícito (?? 0); max(contagem.values()) vira
// Math.max(...contagem.values()).
//
// Tempo: characterReplacement: O(n * k)   (k = caracteres distintos, no
//        máx. 26; max() a cada passo)
//        characterReplacementOtimizado: O(n)
// Espaço: O(k)
// ---------------------------------------------------------------------------
export function characterReplacement(s: string, k: number): number {
    const contagem = new Map<string, number>();
    let esquerda = 0;
    let maiorJanela = 0;

    for (let direita = 0; direita < s.length; direita++) {
        contagem.set(s[direita], (contagem.get(s[direita]) ?? 0) + 1);

        const tamanhoJanela = direita - esquerda + 1;
        const caractereMaisFrequente = Math.max(...contagem.values());
        const trocasNecessarias = tamanhoJanela - caractereMaisFrequente;

        // Se precisar de mais trocas do que k, encolhe a janela pela esquerda
        if (trocasNecessarias > k) {
            contagem.set(s[esquerda], (contagem.get(s[esquerda]) ?? 0) - 1);
            esquerda += 1;
        }

        const tamanhoJanelaAtual = direita - esquerda + 1;
        maiorJanela = Math.max(maiorJanela, tamanhoJanelaAtual);
    }

    return maiorJanela;
}

export function characterReplacementOtimizado(s: string, k: number): number {
    const contagem = new Map<string, number>();
    let esquerda = 0;
    let maiorJanela = 0;
    let maiorFrequencia = 0; // maior frequência de um caractere já vista

    for (let direita = 0; direita < s.length; direita++) {
        const novaContagem = (contagem.get(s[direita]) ?? 0) + 1;
        contagem.set(s[direita], novaContagem);
        // Atualiza em O(1) só com o caractere que acabou de entrar
        maiorFrequencia = Math.max(maiorFrequencia, novaContagem);

        const tamanhoJanela = direita - esquerda + 1;
        const trocasNecessarias = tamanhoJanela - maiorFrequencia;

        // Se precisar de mais trocas do que k, encolhe a janela pela esquerda
        if (trocasNecessarias > k) {
            contagem.set(s[esquerda], (contagem.get(s[esquerda]) ?? 0) - 1);
            esquerda += 1;
        }

        const tamanhoJanelaAtual = direita - esquerda + 1;
        maiorJanela = Math.max(maiorJanela, tamanhoJanelaAtual);
    }

    return maiorJanela;
}
