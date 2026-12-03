// ---------------------------------------------------------------------------
// 50. Pow(x, n)
// https://leetcode.com/problems/powx-n/
//
// Versão em TypeScript de pow_x_n.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: expoente //= 2 vira
// Math.floor(expoente / 2). Não usar expoente >> 1: operadores de bits
// trabalham em 32 bits e quebram para n = -2^31 (que vira 2^31 ao inverter
// o sinal).
//
// Tempo: O(log n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    myPow(x: number, n: number): number {
        if (n < 0) {
            x = 1 / x;
            n = -n;
        }

        let resultado = 1.0;
        let base = x;
        let expoente = n;

        while (expoente > 0) {
            if (expoente % 2 === 1) {
                resultado *= base;
            }
            base *= base;
            expoente = Math.floor(expoente / 2);
        }

        return resultado;
    }
}
