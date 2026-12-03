// ---------------------------------------------------------------------------
// 76. Minimum Window Substring
// https://leetcode.com/problems/minimum-window-substring/
//
// Versão em TypeScript de minimum_window_substring.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Map<string, number> com get(...) ?? 0 no
// lugar do Counter (que devolve 0 para chaves ausentes); Infinity no lugar de
// float("inf").
//
// Tempo: O(m + n)   (m = len(s), n = len(t))
// Espaço: O(tamanho do alfabeto)
// ---------------------------------------------------------------------------

export function minWindow(s: string, t: string): string {
    if (!t || !s) {
        return "";
    }

    // quanto ainda falta de cada caractere (pode ficar negativo)
    const precisa = new Map<string, number>();
    for (const caractere of t) {
        precisa.set(caractere, (precisa.get(caractere) ?? 0) + 1);
    }
    let faltando = t.length;

    let inicioMelhor = 0;
    let tamanhoMelhor = Infinity;
    let esquerda = 0;

    for (let direita = 0; direita < s.length; direita++) {
        const caractere = s[direita];
        const quantidade = precisa.get(caractere) ?? 0;
        if (quantidade > 0) {
            faltando--;
        }
        precisa.set(caractere, quantidade - 1);

        // Janela válida: tenta encolher pela esquerda
        while (faltando === 0) {
            const tamanhoAtual = direita - esquerda + 1;
            if (tamanhoAtual < tamanhoMelhor) {
                tamanhoMelhor = tamanhoAtual;
                inicioMelhor = esquerda;
            }

            const caractereSaindo = s[esquerda];
            const novaQuantidade = (precisa.get(caractereSaindo) ?? 0) + 1;
            precisa.set(caractereSaindo, novaQuantidade);
            if (novaQuantidade > 0) {
                // Tiramos um caractere que era necessário
                faltando++;
            }
            esquerda++;
        }
    }

    if (tamanhoMelhor === Infinity) {
        return "";
    }

    return s.slice(inicioMelhor, inicioMelhor + tamanhoMelhor);
}
