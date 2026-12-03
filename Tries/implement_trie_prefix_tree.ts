// ---------------------------------------------------------------------------
// 208. Implement Trie (Prefix Tree)
// https://leetcode.com/problems/implement-trie-prefix-tree/
//
// Versão em TypeScript de implement_trie_prefix_tree.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: filhos em Map<string, NoDaTrie> no lugar
// do dicionário; nó ausente representado por null.
//
// Tempo: O(L) por inserir/buscar/comecaCom   (L = tamanho da palavra/prefixo)
// Espaço: O(T) para a trie   (T = total de caracteres inseridos)
// ---------------------------------------------------------------------------

export class NoDaTrie {
    filhos: Map<string, NoDaTrie>; // caractere -> NoDaTrie
    fimDePalavra: boolean;

    constructor() {
        this.filhos = new Map<string, NoDaTrie>();
        this.fimDePalavra = false;
    }
}

export class Trie {
    raiz: NoDaTrie;

    constructor() {
        this.raiz = new NoDaTrie();
    }

    inserir(palavra: string): void {
        let noAtual = this.raiz;
        for (const caractere of palavra) {
            let filho = noAtual.filhos.get(caractere);
            if (filho === undefined) {
                filho = new NoDaTrie();
                noAtual.filhos.set(caractere, filho);
            }
            noAtual = filho;
        }
        noAtual.fimDePalavra = true;
    }

    buscar(palavra: string): boolean {
        const noFinal = this.percorrerAte(palavra);
        return noFinal !== null && noFinal.fimDePalavra;
    }

    comecaCom(prefixo: string): boolean {
        return this.percorrerAte(prefixo) !== null;
    }

    // Anda pela trie seguindo os caracteres de `texto`.
    // Retorna o nó final, ou null se o caminho não existir.
    private percorrerAte(texto: string): NoDaTrie | null {
        let noAtual = this.raiz;
        for (const caractere of texto) {
            const filho = noAtual.filhos.get(caractere);
            if (filho === undefined) {
                return null;
            }
            noAtual = filho;
        }
        return noAtual;
    }
}
