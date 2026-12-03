// ---------------------------------------------------------------------------
// 78. Subsets
// https://leetcode.com/problems/subsets/
//
// Versão em TypeScript de subsets.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: subconjunto_atual.copy() vira
// [...subconjuntoAtual].
//
// Tempo: O(n * 2^n)
// Espaço: O(n) de recursão (sem contar a saída)
// ---------------------------------------------------------------------------
export function subconjuntos(numeros: number[]): number[][] {
    const resultado: number[][] = [];

    function backtrack(indiceInicial: number, subconjuntoAtual: number[]): void {
        // Toda vez que entramos aqui, o subconjunto atual já é válido -> salva
        resultado.push([...subconjuntoAtual]);

        for (let indice = indiceInicial; indice < numeros.length; indice++) {
            // Escolhe o número
            subconjuntoAtual.push(numeros[indice]);
            // Explora as próximas escolhas a partir do próximo índice
            backtrack(indice + 1, subconjuntoAtual);
            // Desfaz a escolha (backtrack)
            subconjuntoAtual.pop();
        }
    }

    backtrack(0, []);
    return resultado;
}
