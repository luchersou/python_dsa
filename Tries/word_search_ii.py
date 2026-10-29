# -----------------------------------------------------------------------------
# 212. Word Search II
# https://leetcode.com/problems/word-search-ii/
#
# Problema: Dado um tabuleiro m x n de letras e uma lista de palavras, retornar
# todas as palavras que podem ser formadas por células adjacentes
# (horizontal/vertical), sem reutilizar a mesma célula numa palavra.
#
# Exemplo:
#   Entrada: board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],
#                     ["i","f","l","v"]], words = ["oath","pea","eat","rain"]
#   Saída: ["eat","oath"]
#
# Abordagem: Monta uma trie com todas as palavras (o nó final guarda a palavra)
# e faz DFS com backtracking a partir de cada célula, avançando na trie junto
# com o caminho e podando quando a letra não continua nenhum prefixo. Células
# visitadas são marcadas com '#' e restauradas na volta.
#
# Versão otimizada (buscar_palavras_otimizado): ao achar uma palavra, apaga
# ela do nó (não é achada de novo) e remove da trie os nós que ficaram sem
# filhos, podando ramos já esgotados. O pior caso não muda, mas na prática
# corta muito a busca (é a otimização padrão esperada).
#
# Tempo: O(S + m * n * 4 * 3^(L-1))   (nas duas versões, pior caso)
#        (S = total de caracteres das palavras, L = tamanho da maior palavra)
# Espaço: O(S) para a trie + O(L) de recursão   (nas duas versões)
# -----------------------------------------------------------------------------

class NoDaTrie:
    def __init__(self):
        self.filhos = {}
        self.palavra_completa = None  # guarda a palavra em si quando termina aqui


class Solucao:
    def buscar_palavras(self, tabuleiro: list[list[str]], palavras: list[str]) -> list[str]:
        raiz = self._montar_trie(palavras)

        self.tabuleiro = tabuleiro
        self.linhas = len(tabuleiro)
        self.colunas = len(tabuleiro[0])
        self.palavras_encontradas = set()

        for linha in range(self.linhas):
            for coluna in range(self.colunas):
                self._dfs(linha, coluna, raiz)

        return list(self.palavras_encontradas)

    def _montar_trie(self, palavras: list[str]) -> NoDaTrie:
        raiz = NoDaTrie()
        for palavra in palavras:
            no_atual = raiz
            for caractere in palavra:
                if caractere not in no_atual.filhos:
                    no_atual.filhos[caractere] = NoDaTrie()
                no_atual = no_atual.filhos[caractere]
            no_atual.palavra_completa = palavra
        return raiz

    def _dfs(self, linha: int, coluna: int, no_atual: NoDaTrie) -> None:
        letra = self.tabuleiro[linha][coluna]

        # célula já visitada nesse caminho, ou letra não continua nenhum prefixo válido
        if letra == "#" or letra not in no_atual.filhos:
            return

        proximo_no = no_atual.filhos[letra]

        if proximo_no.palavra_completa is not None:
            self.palavras_encontradas.add(proximo_no.palavra_completa)
            # não damos "return" aqui: pode existir uma palavra maior que continua no mesmo caminho

        self.tabuleiro[linha][coluna] = "#"  # marca célula como visitada

        for delta_linha, delta_coluna in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nova_linha, nova_coluna = linha + delta_linha, coluna + delta_coluna
            if 0 <= nova_linha < self.linhas and 0 <= nova_coluna < self.colunas:
                self._dfs(nova_linha, nova_coluna, proximo_no)

        self.tabuleiro[linha][coluna] = letra  # desfaz a marcação (backtracking)

    def buscar_palavras_otimizado(self, tabuleiro: list[list[str]], palavras: list[str]) -> list[str]:
        raiz = self._montar_trie(palavras)

        self.tabuleiro = tabuleiro
        self.linhas = len(tabuleiro)
        self.colunas = len(tabuleiro[0])
        self.palavras_encontradas_lista = []  # sem set: cada palavra só é achada uma vez

        for linha in range(self.linhas):
            for coluna in range(self.colunas):
                if not raiz.filhos:  # trie vazia: todas as palavras já foram achadas
                    return self.palavras_encontradas_lista
                self._dfs_otimizado(linha, coluna, raiz)

        return self.palavras_encontradas_lista

    def _dfs_otimizado(self, linha: int, coluna: int, no_atual: NoDaTrie) -> None:
        letra = self.tabuleiro[linha][coluna]

        if letra == "#" or letra not in no_atual.filhos:
            return

        proximo_no = no_atual.filhos[letra]

        if proximo_no.palavra_completa is not None:
            self.palavras_encontradas_lista.append(proximo_no.palavra_completa)
            proximo_no.palavra_completa = None  # apaga para não achar de novo

        self.tabuleiro[linha][coluna] = "#"

        for delta_linha, delta_coluna in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nova_linha, nova_coluna = linha + delta_linha, coluna + delta_coluna
            if 0 <= nova_linha < self.linhas and 0 <= nova_coluna < self.colunas:
                self._dfs_otimizado(nova_linha, nova_coluna, proximo_no)

        self.tabuleiro[linha][coluna] = letra

        # poda: nó sem filhos e sem palavra não leva a mais nada, sai da trie
        if not proximo_no.filhos and proximo_no.palavra_completa is None:
            del no_atual.filhos[letra]
