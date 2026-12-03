// ---------------------------------------------------------------------------
// 30. Substring with Concatenation of All Words
// https://leetcode.com/problems/substring-with-concatenation-of-all-words/
//
// Versão em TypeScript de substring_with_concatenation_of_all_words.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Counter vira Map<string, number> com
// get-or-default explícito (?? 0); o fatiamento s[a : b] vira s.slice(a, b);
// range com passo vira for com direita += tamanhoPalavra.
//
// Tempo: O(n * w + m * w)   (n = len(s), m = len(words), w = tamanho da
//        palavra; cada fatia custa O(w))
// Espaço: O(m * w)
// ---------------------------------------------------------------------------
export function findSubstring(s: string, words: string[]): number[] {
    if (s.length === 0 || words.length === 0) {
        return [];
    }

    const tamanhoPalavra = words[0].length;
    const quantidadePalavras = words.length;
    const contagemAlvo = new Map<string, number>();
    for (const palavra of words) {
        contagemAlvo.set(palavra, (contagemAlvo.get(palavra) ?? 0) + 1);
    }
    const resultado: number[] = [];

    // Cada deslocamento alinha a janela em uma "grade" diferente de palavras
    for (let deslocamento = 0; deslocamento < tamanhoPalavra; deslocamento++) {
        let esquerda = deslocamento;
        const contagemJanela = new Map<string, number>();
        let palavrasNaJanela = 0;

        for (
            let direita = deslocamento;
            direita < s.length - tamanhoPalavra + 1;
            direita += tamanhoPalavra
        ) {
            const palavraEntrando = s.slice(direita, direita + tamanhoPalavra);
            const alvo = contagemAlvo.get(palavraEntrando);

            if (alvo !== undefined) {
                contagemJanela.set(palavraEntrando, (contagemJanela.get(palavraEntrando) ?? 0) + 1);
                palavrasNaJanela += 1;

                // Palavra apareceu demais: encolhe pela esquerda até voltar ao limite
                while ((contagemJanela.get(palavraEntrando) ?? 0) > alvo) {
                    const palavraSaindo = s.slice(esquerda, esquerda + tamanhoPalavra);
                    contagemJanela.set(palavraSaindo, (contagemJanela.get(palavraSaindo) ?? 0) - 1);
                    palavrasNaJanela -= 1;
                    esquerda += tamanhoPalavra;
                }

                // Janela com todas as palavras na quantidade certa
                if (palavrasNaJanela === quantidadePalavras) {
                    resultado.push(esquerda);
                }
            } else {
                // Palavra inválida: nenhuma janela que a contenha serve, recomeça depois dela
                contagemJanela.clear();
                palavrasNaJanela = 0;
                esquerda = direita + tamanhoPalavra;
            }
        }
    }

    return resultado;
}
