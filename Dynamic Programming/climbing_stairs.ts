// ---------------------------------------------------------------------------
// 70. Climbing Stairs
// https://leetcode.com/problems/climbing-stairs/
//
// Versão em TypeScript de climbing_stairs.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    climbStairs(n: number): number {
        let formasDoisAtras = 1; // formas de chegar ao degrau 0
        let formasUmAtras = 1;   // formas de chegar ao degrau 1

        for (let i = 2; i <= n; i++) {
            const formasAtual = formasUmAtras + formasDoisAtras;
            formasDoisAtras = formasUmAtras;
            formasUmAtras = formasAtual;
        }

        return formasUmAtras;
    }
}
