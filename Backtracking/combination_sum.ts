// ---------------------------------------------------------------------------
// 39. Combination Sum
// https://leetcode.com/problems/combination-sum/
//
// Versão em TypeScript de combination_sum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: combinacao_atual.copy() vira
// [...combinacaoAtual].
//
// Tempo: O(n^(T/M) * T/M)   (n = qtd. de candidatos, T = alvo,
//        M = menor candidato; T/M = profundidade máxima da recursão)
// Espaço: O(T/M) de recursão (sem contar a saída)
// ---------------------------------------------------------------------------
export function somaCombinacoes(candidatos: number[], alvo: number): number[][] {
    const resultado: number[][] = [];

    function backtrack(indiceInicial: number, combinacaoAtual: number[], somaAtual: number): void {
        if (somaAtual === alvo) {
            resultado.push([...combinacaoAtual]);
            return;
        }
        if (somaAtual > alvo) {
            return; // passou do alvo, esse caminho não serve
        }

        for (let indice = indiceInicial; indice < candidatos.length; indice++) {
            const numero = candidatos[indice];
            combinacaoAtual.push(numero);
            // Passa o MESMO índice (não indice + 1), pois pode reutilizar o número
            backtrack(indice, combinacaoAtual, somaAtual + numero);
            combinacaoAtual.pop();
        }
    }

    backtrack(0, [], 0);
    return resultado;
}
