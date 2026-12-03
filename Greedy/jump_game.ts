// ---------------------------------------------------------------------------
// 55. Jump Game
// https://leetcode.com/problems/jump-game/
//
// Versão em TypeScript de jump_game.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------
export class Solucao {
    canJump(nums: number[]): boolean {
        let alcanceMaximo = 0;

        for (let posicao = 0; posicao < nums.length; posicao++) {
            const salto = nums[posicao];

            // Se a posição atual está além de onde eu conseguia alcançar,
            // é impossível ter chegado até aqui
            if (posicao > alcanceMaximo) {
                return false;
            }

            alcanceMaximo = Math.max(alcanceMaximo, posicao + salto);
        }

        return true;
    }
}
