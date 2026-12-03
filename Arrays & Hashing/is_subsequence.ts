// ---------------------------------------------------------------------------
// 392. Is Subsequence
// https://leetcode.com/problems/is-subsequence/
//
// Versão em TypeScript de is_subsequence.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(len(t))
// Espaço: O(1)
// ---------------------------------------------------------------------------

export function isSubsequence(s: string, t: string): boolean {
    let i = 0; // ponteiro em s

    for (const char of t) {
        if (i < s.length && s[i] === char) {
            i++;
        }
    }

    return i === s.length;
}
