// ---------------------------------------------------------------------------
// 212. Word Search II
// https://leetcode.com/problems/word-search-ii/
//
// Versão em TypeScript de word_search_ii.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: filhos em Map<string, NoDaTrie>; palavra
// ausente no nó é null; os atributos que o Python cria dentro dos métodos
// (tabuleiro, linhas, colunas, ...) são declarados como campos da classe.
//
// Tempo: O(S + m * n * 4 * 3^(L-1))   (nas duas versões, pior caso)
//        (S = total de caracteres das palavras, L = tamanho da maior palavra)
// Espaço: O(S) para a trie + O(L) de recursão   (nas duas versões)
// ---------------------------------------------------------------------------

export class NoDaTrie {
    filhos: Map<string, NoDaTrie>;
    palavraCompleta: string | null; // guarda a palavra em si quando termina aqui

    constructor() {
        this.filhos = new Map<string, NoDaTrie>();
        this.palavraCompleta = null;
    }
}

const DIRECOES: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];

export class Solucao {
    private tabuleiro: string[][] = [];
    private linhas: number = 0;
    private colunas: number = 0;
    private palavrasEncontradas: Set<string> = new Set<string>();
    private palavrasEncontradasLista: string[] = [];

    buscarPalavras(tabuleiro: string[][], palavras: string[]): string[] {
        const raiz = this.montarTrie(palavras);

        this.tabuleiro = tabuleiro;
        this.linhas = tabuleiro.length;
        this.colunas = tabuleiro[0].length;
        this.palavrasEncontradas = new Set<string>();

        for (let linha = 0; linha < this.linhas; linha++) {
            for (let coluna = 0; coluna < this.colunas; coluna++) {
                this.dfs(linha, coluna, raiz);
            }
        }

        return [...this.palavrasEncontradas];
    }

    private montarTrie(palavras: string[]): NoDaTrie {
        const raiz = new NoDaTrie();
        for (const palavra of palavras) {
            let noAtual = raiz;
            for (const caractere of palavra) {
                let filho = noAtual.filhos.get(caractere);
                if (filho === undefined) {
                    filho = new NoDaTrie();
                    noAtual.filhos.set(caractere, filho);
                }
                noAtual = filho;
            }
            noAtual.palavraCompleta = palavra;
        }
        return raiz;
    }

    private dfs(linha: number, coluna: number, noAtual: NoDaTrie): void {
        const letra = this.tabuleiro[linha][coluna];

        // célula já visitada nesse caminho, ou letra não continua nenhum prefixo válido
        const proximoNo = noAtual.filhos.get(letra);
        if (letra === "#" || proximoNo === undefined) {
            return;
        }

        if (proximoNo.palavraCompleta !== null) {
            this.palavrasEncontradas.add(proximoNo.palavraCompleta);
            // não damos "return" aqui: pode existir uma palavra maior que continua no mesmo caminho
        }

        this.tabuleiro[linha][coluna] = "#"; // marca célula como visitada

        for (const [deltaLinha, deltaColuna] of DIRECOES) {
            const novaLinha = linha + deltaLinha;
            const novaColuna = coluna + deltaColuna;
            if (0 <= novaLinha && novaLinha < this.linhas && 0 <= novaColuna && novaColuna < this.colunas) {
                this.dfs(novaLinha, novaColuna, proximoNo);
            }
        }

        this.tabuleiro[linha][coluna] = letra; // desfaz a marcação (backtracking)
    }

    buscarPalavrasOtimizado(tabuleiro: string[][], palavras: string[]): string[] {
        const raiz = this.montarTrie(palavras);

        this.tabuleiro = tabuleiro;
        this.linhas = tabuleiro.length;
        this.colunas = tabuleiro[0].length;
        this.palavrasEncontradasLista = []; // sem Set: cada palavra só é achada uma vez

        for (let linha = 0; linha < this.linhas; linha++) {
            for (let coluna = 0; coluna < this.colunas; coluna++) {
                if (raiz.filhos.size === 0) { // trie vazia: todas as palavras já foram achadas
                    return this.palavrasEncontradasLista;
                }
                this.dfsOtimizado(linha, coluna, raiz);
            }
        }

        return this.palavrasEncontradasLista;
    }

    private dfsOtimizado(linha: number, coluna: number, noAtual: NoDaTrie): void {
        const letra = this.tabuleiro[linha][coluna];

        const proximoNo = noAtual.filhos.get(letra);
        if (letra === "#" || proximoNo === undefined) {
            return;
        }

        if (proximoNo.palavraCompleta !== null) {
            this.palavrasEncontradasLista.push(proximoNo.palavraCompleta);
            proximoNo.palavraCompleta = null; // apaga para não achar de novo
        }

        this.tabuleiro[linha][coluna] = "#";

        for (const [deltaLinha, deltaColuna] of DIRECOES) {
            const novaLinha = linha + deltaLinha;
            const novaColuna = coluna + deltaColuna;
            if (0 <= novaLinha && novaLinha < this.linhas && 0 <= novaColuna && novaColuna < this.colunas) {
                this.dfsOtimizado(novaLinha, novaColuna, proximoNo);
            }
        }

        this.tabuleiro[linha][coluna] = letra;

        // poda: nó sem filhos e sem palavra não leva a mais nada, sai da trie
        if (proximoNo.filhos.size === 0 && proximoNo.palavraCompleta === null) {
            noAtual.filhos.delete(letra);
        }
    }
}
