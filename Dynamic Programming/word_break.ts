// ---------------------------------------------------------------------------
// 139. Word Break
// https://leetcode.com/problems/word-break/
//
// Versão em TypeScript de word_break.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: na versão otimizada, a trie de dicts
// aninhados com a chave especial FIM vira uma classe NoDaTrie com
// Map<string, NoDaTrie> de filhos e um flag fimDePalavra (tipagem estrita sem
// any; o flag substitui a chave FIM, sem risco de colisão com letras).
//
// Tempo: wordBreak: O(n³)   (n² cortes, cada fatia/hash custa O(n))
//        wordBreakOtimizado: O(n * L + D)   (D = total de letras do dicionário)
// Espaço: O(n + D)
// ---------------------------------------------------------------------------

export class NoDaTrie {
    filhos: Map<string, NoDaTrie>;
    fimDePalavra: boolean;

    constructor() {
        this.filhos = new Map<string, NoDaTrie>();
        this.fimDePalavra = false;
    }
}

export class Solucao {
    wordBreak(s: string, wordDict: string[]): boolean {
        const dicionario = new Set<string>(wordDict);
        const podeQuebrar: boolean[] = new Array<boolean>(s.length + 1).fill(false);
        podeQuebrar[0] = true; // prefixo vazio é sempre válido

        for (let fim = 1; fim <= s.length; fim++) {
            for (let corte = 0; corte < fim; corte++) {
                if (podeQuebrar[corte] && dicionario.has(s.slice(corte, fim))) {
                    podeQuebrar[fim] = true;
                    break;
                }
            }
        }

        return podeQuebrar[s.length];
    }

    wordBreakOtimizado(s: string, wordDict: string[]): boolean {
        // Trie: cada nó tem um Map letra -> filho; fimDePalavra marca palavra completa
        const raiz = new NoDaTrie();
        for (const palavra of wordDict) {
            let no = raiz;
            for (const letra of palavra) {
                let filho = no.filhos.get(letra);
                if (filho === undefined) {
                    filho = new NoDaTrie();
                    no.filhos.set(letra, filho);
                }
                no = filho;
            }
            no.fimDePalavra = true;
        }

        const podeQuebrar: boolean[] = new Array<boolean>(s.length + 1).fill(false);
        podeQuebrar[0] = true; // prefixo vazio é sempre válido

        for (let inicio = 0; inicio < s.length; inicio++) {
            if (!podeQuebrar[inicio]) {
                continue;
            }

            // Andamos pela trie a partir de s[inicio]; para quando sai da trie
            let no: NoDaTrie | undefined = raiz;
            for (let fim = inicio; fim < s.length; fim++) {
                no = no.filhos.get(s[fim]);
                if (no === undefined) {
                    break;
                }
                if (no.fimDePalavra) {
                    podeQuebrar[fim + 1] = true;
                }
            }
        }

        return podeQuebrar[s.length];
    }
}
