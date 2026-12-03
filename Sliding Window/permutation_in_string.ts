// ---------------------------------------------------------------------------
// 567. Permutation in String
// https://leetcode.com/problems/permutation-in-string/
//
// Versão em TypeScript de permutation_in_string.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Counter vira Map<string, number> com
// get-or-default explícito (?? 0); como Map não tem ==, a comparação
// contagem_janela == contagem_alvo é feita pela função mapasIguais (mesmo
// tamanho e mesma contagem para cada chave).
//
// Tempo: checkInclusion: O(n1 + n2 * k);
//        checkInclusionOtimizado: O(n1 + n2)
//        (n1 = len(s1), n2 = len(s2), k = caracteres distintos, no máx. 26,
//        custo de comparar os Counters)
// Espaço: O(k)
// ---------------------------------------------------------------------------

function contar(texto: string): Map<string, number> {
    const contagem = new Map<string, number>();
    for (const caractere of texto) {
        contagem.set(caractere, (contagem.get(caractere) ?? 0) + 1);
    }
    return contagem;
}

// Equivalente a Counter == Counter (as chaves com contagem 0 já foram removidas)
function mapasIguais(a: Map<string, number>, b: Map<string, number>): boolean {
    if (a.size !== b.size) {
        return false;
    }
    for (const [chave, valor] of a) {
        if (b.get(chave) !== valor) {
            return false;
        }
    }
    return true;
}

export function checkInclusion(s1: string, s2: string): boolean {
    const tamanhoJanela = s1.length;
    const contagemAlvo = contar(s1);

    if (tamanhoJanela > s2.length) {
        return false;
    }

    const contagemJanela = contar(s2.slice(0, tamanhoJanela));

    if (mapasIguais(contagemJanela, contagemAlvo)) {
        return true;
    }

    for (let i = tamanhoJanela; i < s2.length; i++) {
        const caractereEntrando = s2[i];
        const caractereSaindo = s2[i - tamanhoJanela];

        contagemJanela.set(caractereEntrando, (contagemJanela.get(caractereEntrando) ?? 0) + 1);
        contagemJanela.set(caractereSaindo, (contagemJanela.get(caractereSaindo) ?? 0) - 1);

        // Remove do dicionário para a comparação com contagemAlvo funcionar certo
        if (contagemJanela.get(caractereSaindo) === 0) {
            contagemJanela.delete(caractereSaindo);
        }

        if (mapasIguais(contagemJanela, contagemAlvo)) {
            return true;
        }
    }

    return false;
}

export function checkInclusionOtimizado(s1: string, s2: string): boolean {
    const tamanhoJanela = s1.length;

    if (tamanhoJanela > s2.length) {
        return false;
    }

    const contagemAlvo = contar(s1);
    const contagemJanela = new Map<string, number>();

    const caracteresDistintos = contagemAlvo.size;
    let caracteresQueBatem = 0; // caracteres de s1 com a mesma contagem na janela

    for (let i = 0; i < s2.length; i++) {
        const caractereEntrando = s2[i];
        const alvoEntrando = contagemAlvo.get(caractereEntrando);

        if (alvoEntrando !== undefined) {
            const novaContagem = (contagemJanela.get(caractereEntrando) ?? 0) + 1;
            contagemJanela.set(caractereEntrando, novaContagem);

            // Acabou de atingir a contagem certa, ou acabou de passar dela
            if (novaContagem === alvoEntrando) {
                caracteresQueBatem += 1;
            } else if (novaContagem === alvoEntrando + 1) {
                caracteresQueBatem -= 1;
            }
        }

        // A janela passou do tamanho de s1: remove o caractere mais à esquerda
        if (i >= tamanhoJanela) {
            const caractereSaindo = s2[i - tamanhoJanela];
            const alvoSaindo = contagemAlvo.get(caractereSaindo);

            if (alvoSaindo !== undefined) {
                const contagemAtual = contagemJanela.get(caractereSaindo) ?? 0;

                // Estava batendo e vai deixar de bater (ou o contrário)
                if (contagemAtual === alvoSaindo) {
                    caracteresQueBatem -= 1;
                }

                contagemJanela.set(caractereSaindo, contagemAtual - 1);

                if (contagemAtual - 1 === alvoSaindo) {
                    caracteresQueBatem += 1;
                }
            }
        }

        // Todos os caracteres de s1 batem: a janela é uma permutação de s1
        if (caracteresQueBatem === caracteresDistintos) {
            return true;
        }
    }

    return false;
}
