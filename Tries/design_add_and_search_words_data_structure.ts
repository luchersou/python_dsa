// ---------------------------------------------------------------------------
// 211. Design Add and Search Words Data Structure
// https://leetcode.com/problems/design-add-and-search-words-data-structure/
//
// Versão em TypeScript de design_add_and_search_words_data_structure.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: filhos em Map<string, NoDaTrie> no lugar
// do dicionário; em vez de fatiar a palavra (palavra[indice + 1:]), a busca
// recursiva recebe o índice de início, evitando criar substrings.
//
// Tempo: O(L) por adicionarPalavra; buscar O(L) sem curingas e, no pior caso,
//        O(26^d * L) com d curingas   (L = tamanho da palavra)
// Espaço: O(T) para a trie + O(L) de recursão na busca
//         (T = total de caracteres inseridos)
// ---------------------------------------------------------------------------

export class NoDaTrie {
    filhos: Map<string, NoDaTrie>;
    fimDePalavra: boolean;

    constructor() {
        this.filhos = new Map<string, NoDaTrie>();
        this.fimDePalavra = false;
    }
}

export class DicionarioDePalavras {
    raiz: NoDaTrie;

    constructor() {
        this.raiz = new NoDaTrie();
    }

    adicionarPalavra(palavra: string): void {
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
        return this.buscarAPartirDe(palavra, 0, this.raiz);
    }

    private buscarAPartirDe(palavra: string, inicio: number, noInicial: NoDaTrie): boolean {
        let noAtual = noInicial;
        for (let indice = inicio; indice < palavra.length; indice++) {
            const caractere = palavra[indice];
            if (caractere === ".") {
                // curinga: tenta todos os filhos possíveis nesse ponto
                for (const filho of noAtual.filhos.values()) {
                    if (this.buscarAPartirDe(palavra, indice + 1, filho)) {
                        return true;
                    }
                }
                return false;
            } else {
                const proximo = noAtual.filhos.get(caractere);
                if (proximo === undefined) {
                    return false;
                }
                noAtual = proximo;
            }
        }

        return noAtual.fimDePalavra;
    }
}
