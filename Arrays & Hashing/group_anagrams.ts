// ---------------------------------------------------------------------------
// 49. Group Anagrams
// https://leetcode.com/problems/group-anagrams/
//
// Versão em TypeScript de group_anagrams.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Map no lugar do defaultdict(list); na
// versão otimizada, a chave é a string "c0,c1,...,c25" (contagem.join(","))
// em vez de tupla, já que arrays não servem como chave de Map por valor.
//
// Tempo: groupAnagrams: O(n * k log k); groupAnagramsOtimizado: O(n * k)
//   (n = quantidade de strings, k = maior tamanho)
// Espaço: O(n * k)
// ---------------------------------------------------------------------------

export function groupAnagrams(strs: string[]): string[][] {
    const grupos = new Map<string, string[]>();

    for (const palavra of strs) {
        // Anagramas têm as mesmas letras, então a versão ordenada é igual
        const chave = [...palavra].sort().join("");
        const grupo = grupos.get(chave);
        if (grupo) {
            grupo.push(palavra);
        } else {
            grupos.set(chave, [palavra]);
        }
    }

    return [...grupos.values()];
}

export function groupAnagramsOtimizado(strs: string[]): string[][] {
    const grupos = new Map<string, string[]>();
    const codigoA = "a".charCodeAt(0);

    for (const palavra of strs) {
        // Anagramas têm a mesma contagem de cada letra ('a' a 'z')
        const contagem: number[] = new Array<number>(26).fill(0);
        for (let i = 0; i < palavra.length; i++) {
            contagem[palavra.charCodeAt(i) - codigoA]++;
        }

        const chave = contagem.join(",");
        const grupo = grupos.get(chave);
        if (grupo) {
            grupo.push(palavra);
        } else {
            grupos.set(chave, [palavra]);
        }
    }

    return [...grupos.values()];
}
