// ---------------------------------------------------------------------------
// 40. Combination Sum II
// https://leetcode.com/problems/combination-sum-ii/
//
// Versão em TypeScript de combination_sum_ii.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: sorted(candidatos) vira
// [...candidatos].sort((a, b) => a - b) (sem o comparador, o sort ordenaria
// como texto); combinacao_atual.copy() vira [...combinacaoAtual].
//
// Tempo: O(n * 2^n)   (n = qtd. de candidatos; inclui ordenação O(n log n))
// Espaço: O(n) (cópia ordenada + recursão, sem contar a saída)
// ---------------------------------------------------------------------------
export function somaCombinacoesComDuplicatas(candidatos: number[], alvo: number): number[][] {
    const candidatosOrdenados = [...candidatos].sort((a, b) => a - b);
    const resultado: number[][] = [];

    function backtrack(indiceInicial: number, combinacaoAtual: number[], somaAtual: number): void {
        if (somaAtual === alvo) {
            resultado.push([...combinacaoAtual]);
            return;
        }

        for (let indice = indiceInicial; indice < candidatosOrdenados.length; indice++) {
            const numero = candidatosOrdenados[indice];

            // Poda: se já passou do alvo, os próximos também vão passar (lista ordenada)
            if (somaAtual + numero > alvo) {
                break;
            }

            // Pula duplicatas no MESMO nível de recursão
            const ehDuplicata = indice > indiceInicial && numero === candidatosOrdenados[indice - 1];
            if (ehDuplicata) {
                continue;
            }

            combinacaoAtual.push(numero);
            // indice + 1 pois cada posição só pode ser usada uma vez
            backtrack(indice + 1, combinacaoAtual, somaAtual + numero);
            combinacaoAtual.pop();
        }
    }

    backtrack(0, [], 0);
    return resultado;
}
