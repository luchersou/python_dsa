// ---------------------------------------------------------------------------
// 560. Subarray Sum Equals K
// https://leetcode.com/problems/subarray-sum-equals-k/
//
// Versão em TypeScript de subarray_sum_equals_k.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Map<number, number> com get(...) ?? 0 no
// lugar do defaultdict(int).
//
// Tempo: O(n)
// Espaço: O(n)
// ---------------------------------------------------------------------------

export function subarraySum(nums: number[], k: number): number {
    const vezesQueApareceu = new Map<number, number>();
    vezesQueApareceu.set(0, 1); // prefixo vazio, para subarrays que começam no índice 0

    let somaAtual = 0;
    let totalSubarrays = 0;

    for (const numero of nums) {
        somaAtual += numero;
        totalSubarrays += vezesQueApareceu.get(somaAtual - k) ?? 0;
        vezesQueApareceu.set(somaAtual, (vezesQueApareceu.get(somaAtual) ?? 0) + 1);
    }

    return totalSubarrays;
}
