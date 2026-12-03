// ---------------------------------------------------------------------------
// 300. Longest Increasing Subsequence
// https://leetcode.com/problems/longest-increasing-subsequence/
//
// Versão em TypeScript de longest_increasing_subsequence.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: JS não tem bisect, então bisectLeft é
// implementada à mão (busca binária pela primeira posição com valor >= alvo).
//
// Tempo: O(n log n)
// Espaço: O(n)
// ---------------------------------------------------------------------------

// Equivalente ao bisect.bisect_left do Python
function bisectLeft(lista: number[], alvo: number): number {
    let baixo = 0;
    let alto = lista.length;
    while (baixo < alto) {
        const meio = Math.floor((baixo + alto) / 2);
        if (lista[meio] < alvo) {
            baixo = meio + 1;
        } else {
            alto = meio;
        }
    }
    return baixo;
}

export class Solucao {
    lengthOfLIS(nums: number[]): number {
        const menoresFinais: number[] = [];

        for (const numero of nums) {
            const posicao = bisectLeft(menoresFinais, numero);

            if (posicao === menoresFinais.length) {
                menoresFinais.push(numero);
            } else {
                menoresFinais[posicao] = numero;
            }
        }

        return menoresFinais.length;
    }
}
