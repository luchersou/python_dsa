// ---------------------------------------------------------------------------
// 242. Valid Anagram
// https://leetcode.com/problems/valid-anagram/
//
// Versão em TypeScript de valid_anagram.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: não há Counter nem comparação de
// dicionários com ==; a função auxiliar contar monta um Map de frequências e
// comparamos os dois Maps chave a chave. Na versão ordenando, sorted(s) vira
// [...s].sort().join("") e comparamos as strings resultantes.
//
// Tempo: isAnagram: O(n); isAnagramOrdenando: O(n log n)
// Espaço: O(n)
// ---------------------------------------------------------------------------

function contar(texto: string): Map<string, number> {
    const contagem = new Map<string, number>();
    for (const caractere of texto) {
        contagem.set(caractere, (contagem.get(caractere) ?? 0) + 1);
    }
    return contagem;
}

export function isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) {
        return false;
    }

    const contagemS = contar(s);
    const contagemT = contar(t);

    if (contagemS.size !== contagemT.size) {
        return false;
    }
    for (const [caractere, quantidade] of contagemS) {
        if (contagemT.get(caractere) !== quantidade) {
            return false;
        }
    }
    return true;
}

export function isAnagramOrdenando(s: string, t: string): boolean {
    if (s.length !== t.length) {
        return false;
    }
    return [...s].sort().join("") === [...t].sort().join("");
}
