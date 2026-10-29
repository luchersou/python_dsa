# ---------------------------------------------------------------------------
# 127. Word Ladder
# https://leetcode.com/problems/word-ladder/
#
# Problema: Dadas beginWord, endWord e uma lista wordList, retornar o número
# de palavras da menor sequência de transformação de beginWord até endWord,
# trocando uma letra por vez e usando só palavras de wordList. Retornar 0 se
# não existir.
#
# Exemplo:
#   Entrada: beginWord = "hit", endWord = "cog",
#            wordList = ["hot","dot","dog","lot","log","cog"]
#   Saída: 5
#   Explicação: Uma sequência mínima é "hit" -> "hot" -> "dot" -> "dog" ->
#   "cog", com 5 palavras.
#
# Abordagem: BFS a partir de beginWord. Para cada palavra, gera todas as
# vizinhas trocando cada posição por cada uma das 26 letras e enfileira as
# que estão em wordList e ainda não foram visitadas.
#
# Tempo: O(n * L² * 26)   (n = len(wordList), L = tamanho das palavras)
# Espaço: O(n * L)
# ---------------------------------------------------------------------------
from collections import deque


class Solucao:
    def ladderLength(self, beginWord: str, endWord: str, wordList: list[str]) -> int:
        palavras_disponiveis = set(wordList)

        if endWord not in palavras_disponiveis:
            return 0

        fila = deque([(beginWord, 1)])
        visitadas = {beginWord}
        letras = "abcdefghijklmnopqrstuvwxyz"

        while fila:
            palavra_atual, tamanho_do_caminho = fila.popleft()

            if palavra_atual == endWord:
                return tamanho_do_caminho

            for posicao in range(len(palavra_atual)):
                for letra in letras:
                    # Troca uma letra por vez, formando uma palavra vizinha
                    palavra_vizinha = (
                        palavra_atual[:posicao] + letra + palavra_atual[posicao + 1:]
                    )

                    if palavra_vizinha in palavras_disponiveis and palavra_vizinha not in visitadas:
                        visitadas.add(palavra_vizinha)
                        fila.append((palavra_vizinha, tamanho_do_caminho + 1))

        return 0
