# ---------------------------------------------------------------------------
# 875. Koko Eating Bananas
# https://leetcode.com/problems/koko-eating-bananas/
#
# Problema: Há n pilhas de bananas ('piles') e Koko tem 'h' horas. A cada
# hora ela come até k bananas de uma única pilha. Retornar o menor inteiro k
# que permite comer todas as bananas em até h horas.
#
# Exemplo:
#   Entrada: piles = [3,6,7,11], h = 8
#   Saída: 4
#
# Abordagem: Busca binária na resposta (velocidade entre 1 e max(piles)):
# para cada velocidade calcula as horas necessárias (soma dos tetos); se cabe
# em h, tenta uma velocidade menor, senão aumenta.
#
# Tempo: O(n * log M)   (n = qtd. de pilhas, M = max(piles))
# Espaço: O(1)
# ---------------------------------------------------------------------------
import math


def min_eating_speed(piles: list[int], h: int) -> int:
    def horas_necessarias(velocidade: int) -> int:
        # Quantas horas Koko leva pra comer todas as pilhas
        # nessa velocidade (arredondando pra cima em cada pilha)
        return sum(math.ceil(pilha / velocidade) for pilha in piles)

    esquerda, direita = 1, max(piles)

    while esquerda < direita:
        meio = (esquerda + direita) // 2

        if horas_necessarias(meio) <= h:
            # Essa velocidade dá conta a tempo;
            # tenta achar uma velocidade menor ainda
            direita = meio
        else:
            # Muito lenta, precisa de mais velocidade
            esquerda = meio + 1

    return esquerda
