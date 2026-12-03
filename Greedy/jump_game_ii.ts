// ---------------------------------------------------------------------------
// 45. Jump Game II
// https://leetcode.com/problems/jump-game-ii/
//
// Versão em TypeScript de jump_game_ii.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------
export class Solucao {
    jump(nums: number[]): number {
        let quantidadeSaltos = 0;
        let fimAlcanceAtual = 0;
        let alcanceMaximo = 0;

        // Não precisa avaliar o último índice, pois ali já é a chegada
        for (let posicao = 0; posicao < nums.length - 1; posicao++) {
            alcanceMaximo = Math.max(alcanceMaximo, posicao + nums[posicao]);

            // Quando chego no limite do alcance atual, sou obrigado
            // a dar mais um salto para poder ir além
            if (posicao === fimAlcanceAtual) {
                quantidadeSaltos += 1;
                fimAlcanceAtual = alcanceMaximo;
            }
        }

        return quantidadeSaltos;
    }
}
