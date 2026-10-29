# ---------------------------------------------------------------------------
# 518. Coin Change II
# https://leetcode.com/problems/coin-change-ii/
#
# Problema: dadas moedas de valores coins (quantidade ilimitada de cada) e um
# valor amount, retornar quantas combinações de moedas somam amount (0 se
# nenhuma).
#
# Exemplo:
#   Entrada: amount = 5, coins = [1,2,5]
#   Saída: 4
#   Explicação: há quatro formas: 5=5, 5=2+2+1, 5=2+1+1+1, 5=1+1+1+1+1
#
# Abordagem: formas[valor] = quantas combinações de moedas formam "valor".
# O laço de FORA é sobre as moedas: assim cada combinação é contada uma vez
# só, sem considerar a ordem (1+2 e 2+1 viram a mesma combinação). Se
# invertêssemos os laços, contaríamos permutações.
#
# Tempo: O(valor_alvo * m)   (valor_alvo = amount, m = quantidade de moedas)
# Espaço: O(valor_alvo)
# ---------------------------------------------------------------------------
class Solucao:
    def change(self, amount: int, coins: list[int]) -> int:
        formas = [1] + [0] * amount  # uma forma de formar 0: não usar moeda nenhuma

        for moeda in coins:
            for valor in range(moeda, amount + 1):
                formas[valor] += formas[valor - moeda]

        return formas[amount]
