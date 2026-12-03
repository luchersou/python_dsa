// ---------------------------------------------------------------------------
// 128. Longest Consecutive Sequence
// https://leetcode.com/problems/longest-consecutive-sequence/
//
// Versão em TypeScript de longest_consecutive_sequence.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)   (cada número é visitado no máximo duas vezes)
// Espaço: O(n)
// ---------------------------------------------------------------------------

export function longestConsecutive(nums: number[]): number {
    const conjunto = new Set<number>(nums);
    let maiorSequencia = 0;

    for (const num of conjunto) {
        // Só começa a contar se for o INÍCIO de uma sequência
        // (ou seja, num - 1 não existe no conjunto)
        if (!conjunto.has(num - 1)) {
            let tamanhoAtual = 1;
            while (conjunto.has(num + tamanhoAtual)) {
                tamanhoAtual++;
            }
            maiorSequencia = Math.max(maiorSequencia, tamanhoAtual);
        }
    }

    return maiorSequencia;
}
