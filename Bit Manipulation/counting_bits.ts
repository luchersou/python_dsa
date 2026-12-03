// ---------------------------------------------------------------------------
// 338. Counting Bits
// https://leetcode.com/problems/counting-bits/
//
// Versão em TypeScript de counting_bits.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(n) para o resultado
// ---------------------------------------------------------------------------

export class Solucao {
    countBits(n: number): number[] {
        const quantidadeDeUns: number[] = new Array<number>(n + 1).fill(0);

        for (let numero = 1; numero <= n; numero++) {
            quantidadeDeUns[numero] = quantidadeDeUns[numero >> 1] + (numero & 1);
        }

        return quantidadeDeUns;
    }
}
