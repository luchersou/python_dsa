// ---------------------------------------------------------------------------
// 191. Number of 1 Bits
// https://leetcode.com/problems/number-of-1-bits/
//
// Versão em TypeScript de number_of_1_bits.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: no JavaScript os operadores de bits
// trabalham com inteiros de 32 bits com sinal. Para n acima de 2^31 - 1, o
// & devolveria um número negativo; o >>> 0 reinterpreta o resultado como sem
// sinal, então o laço termina corretamente para qualquer n de 32 bits.
//
// Tempo: O(k)   (k = quantidade de bits 1, no máximo 32)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    hammingWeight(n: number): number {
        let quantidadeDeUns = 0;

        while (n !== 0) {
            n = (n & (n - 1)) >>> 0;
            quantidadeDeUns++;
        }

        return quantidadeDeUns;
    }
}
