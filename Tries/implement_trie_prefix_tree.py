# -----------------------------------------------------------------------------
# 208. Implement Trie (Prefix Tree)
# https://leetcode.com/problems/implement-trie-prefix-tree/
#
# Problema: Implementar uma trie (árvore de prefixos) com as operações
# insert(palavra), search(palavra) -> bool (a palavra foi inserida?) e
# startsWith(prefixo) -> bool (alguma palavra inserida começa com o prefixo?).
#
# Exemplo:
#   Entrada: ["Trie", "insert", "search", "search", "startsWith", "insert",
#             "search"]
#            [[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]
#   Saída: [null, null, true, false, true, null, true]
#   Explicação: insere "apple"; search("apple") = true; search("app") = false;
#               startsWith("app") = true; insere "app"; search("app") = true
#
# Abordagem: Cada nó guarda um dicionário caractere -> filho e um flag de fim
# de palavra. Inserir cria os nós do caminho; buscar e comeca_com percorrem o
# caminho (_percorrer_ate) e diferem só na checagem do flag no nó final.
#
# Tempo: O(L) por inserir/buscar/comeca_com   (L = tamanho da palavra/prefixo)
# Espaço: O(T) para a trie   (T = total de caracteres inseridos)
# -----------------------------------------------------------------------------

class NoDaTrie:
    def __init__(self):
        self.filhos = {}  # dicionário: caractere -> NoDaTrie
        self.fim_de_palavra = False


class Trie:
    def __init__(self):
        self.raiz = NoDaTrie()

    def inserir(self, palavra: str) -> None:
        no_atual = self.raiz
        for caractere in palavra:
            if caractere not in no_atual.filhos:
                no_atual.filhos[caractere] = NoDaTrie()
            no_atual = no_atual.filhos[caractere]
        no_atual.fim_de_palavra = True

    def buscar(self, palavra: str) -> bool:
        no_final = self._percorrer_ate(palavra)
        return no_final is not None and no_final.fim_de_palavra

    def comeca_com(self, prefixo: str) -> bool:
        return self._percorrer_ate(prefixo) is not None

    def _percorrer_ate(self, texto: str) -> NoDaTrie | None:
        """Anda pela trie seguindo os caracteres de `texto`.
        Retorna o nó final, ou None se o caminho não existir."""
        no_atual = self.raiz
        for caractere in texto:
            if caractere not in no_atual.filhos:
                return None
            no_atual = no_atual.filhos[caractere]
        return no_atual
