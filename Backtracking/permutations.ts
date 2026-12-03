// ---------------------------------------------------------------------------
// 46. Permutations
// https://leetcode.com/problems/permutations/
//
// Versão em TypeScript de permutations.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: permutacao_atual.copy() vira
// [...permutacaoAtual].
//
// Tempo: O(n * n!)
// Espaço: O(n) (recursão + permutação atual + marcadores; sem contar a saída)
// ---------------------------------------------------------------------------
export function permutacoes(numeros: number[]): number[][] {
    const resultado: number[][] = [];
    const permutacaoAtual: number[] = [];
    const numerosUsados: boolean[] = new Array<boolean>(numeros.length).fill(false);

    function backtrack(): void {
        // Se a permutação atual já tem o tamanho da lista original, está completa
        if (permutacaoAtual.length === numeros.length) {
            resultado.push([...permutacaoAtual]);
            return;
        }

        for (let indice = 0; indice < numeros.length; indice++) {
            if (numerosUsados[indice]) {
                continue; // pula números já usados nessa permutação
            }

            // Escolhe
            numerosUsados[indice] = true;
            permutacaoAtual.push(numeros[indice]);

            // Explora
            backtrack();

            // Desfaz (backtrack)
            permutacaoAtual.pop();
            numerosUsados[indice] = false;
        }
    }

    backtrack();
    return resultado;
}
