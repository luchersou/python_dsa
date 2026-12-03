// ---------------------------------------------------------------------------
// 90. Subsets II
// https://leetcode.com/problems/subsets-ii/
//
// Versão em TypeScript de subsets_ii.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: sorted(numeros) vira
// [...numeros].sort((a, b) => a - b) (sem o comparador, o sort ordenaria
// como texto); subconjunto_atual.copy() vira [...subconjuntoAtual].
//
// Tempo: O(n * 2^n)   (inclui ordenação O(n log n))
// Espaço: O(n) (cópia ordenada + recursão, sem contar a saída)
// ---------------------------------------------------------------------------
export function subconjuntosComDuplicatas(numeros: number[]): number[][] {
    const numerosOrdenados = [...numeros].sort((a, b) => a - b); // ordenar ajuda a agrupar duplicatas
    const resultado: number[][] = [];

    function backtrack(indiceInicial: number, subconjuntoAtual: number[]): void {
        resultado.push([...subconjuntoAtual]);

        for (let indice = indiceInicial; indice < numerosOrdenados.length; indice++) {
            // Pula duplicatas no MESMO nível de recursão, exceto a primeira ocorrência
            const ehDuplicata =
                indice > indiceInicial && numerosOrdenados[indice] === numerosOrdenados[indice - 1];
            if (ehDuplicata) {
                continue;
            }

            subconjuntoAtual.push(numerosOrdenados[indice]);
            backtrack(indice + 1, subconjuntoAtual);
            subconjuntoAtual.pop();
        }
    }

    backtrack(0, []);
    return resultado;
}
