# -----------------------------------------------------------------------------
# 211. Design Add and Search Words Data Structure
# https://leetcode.com/problems/design-add-and-search-words-data-structure/
#
# Problema: Projetar uma estrutura que suporte addWord(palavra) e
# search(palavra) -> bool, onde a busca pode conter '.', que casa com
# qualquer letra.
#
# Exemplo:
#   Entrada: ["WordDictionary", "addWord", "addWord", "addWord", "search",
#             "search", "search", "search"]
#            [[], ["bad"], ["dad"], ["mad"], ["pad"], ["bad"], [".ad"],
#             ["b.."]]
#   Saída: [null, null, null, null, false, true, true, true]
#   Explicação: search("pad") = false; search("bad") = true;
#               search(".ad") = true; search("b..") = true
#
# Abordagem: Trie com dicionário de filhos por nó. adicionar_palavra insere
# normalmente; buscar percorre a trie e, ao encontrar '.', tenta recursivamente
# todos os filhos com o restante da palavra (backtracking).
#
# Tempo: O(L) por adicionar_palavra; buscar O(L) sem curingas e, no pior caso,
#        O(26^d * L) com d curingas   (L = tamanho da palavra)
# Espaço: O(T) para a trie + O(L) de recursão/fatias na busca
#         (T = total de caracteres inseridos)
# -----------------------------------------------------------------------------

class NoDaTrie:
    def __init__(self):
        self.filhos = {}
        self.fim_de_palavra = False


class DicionarioDePalavras:
    def __init__(self):
        self.raiz = NoDaTrie()

    def adicionar_palavra(self, palavra: str) -> None:
        no_atual = self.raiz
        for caractere in palavra:
            if caractere not in no_atual.filhos:
                no_atual.filhos[caractere] = NoDaTrie()
            no_atual = no_atual.filhos[caractere]
        no_atual.fim_de_palavra = True

    def buscar(self, palavra: str) -> bool:
        return self._buscar_a_partir_de(palavra, self.raiz)

    def _buscar_a_partir_de(self, palavra: str, no_atual: NoDaTrie) -> bool:
        for indice, caractere in enumerate(palavra):
            if caractere == ".":
                # curinga: tenta todos os filhos possíveis nesse ponto
                resto_da_palavra = palavra[indice + 1:]
                for filho in no_atual.filhos.values():
                    if self._buscar_a_partir_de(resto_da_palavra, filho):
                        return True
                return False
            else:
                if caractere not in no_atual.filhos:
                    return False
                no_atual = no_atual.filhos[caractere]

        return no_atual.fim_de_palavra
