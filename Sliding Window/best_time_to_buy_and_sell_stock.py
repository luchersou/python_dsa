# ---------------------------------------------------------------------------
# 121. Best Time to Buy and Sell Stock
# https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
#
# Problema: dado um array prices onde prices[i] é o preço de uma ação no dia
# i, retornar o lucro máximo comprando em um dia e vendendo em um dia futuro.
# Se nenhum lucro for possível, retornar 0.
#
# Exemplo:
#   Entrada: prices = [7,1,5,3,6,4]
#   Saída: 5
#   Explicação: compra no dia 2 (preço = 1) e vende no dia 5 (preço = 6),
#   lucro = 6 - 1 = 5.
#
# Abordagem: percorre os preços uma vez guardando o menor preço visto até
# agora; para cada dia calcula o lucro de vender hoje e atualiza o máximo.
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------

def max_profit(prices):
    menor_preco = prices[0]
    maior_lucro = 0

    for preco_atual in prices:
        if preco_atual < menor_preco:
            menor_preco = preco_atual
        else:
            lucro = preco_atual - menor_preco
            maior_lucro = max(maior_lucro, lucro)

    return maior_lucro
