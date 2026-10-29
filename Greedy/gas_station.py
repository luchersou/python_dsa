# ---------------------------------------------------------------------------
# 134. Gas Station
# https://leetcode.com/problems/gas-station/
#
# Problema: Há n postos em um circuito; o posto i tem gas[i] de combustível e
# ir dele ao próximo custa cost[i]. Começando com o tanque vazio, retornar o
# índice do posto de partida que permite dar a volta completa, ou -1.
#
# Exemplo:
#   Entrada: gas = [1,2,3,4,5], cost = [3,4,5,1,2]
#   Saída: 3
#   Explicação: Partindo do posto 3 com 4 de combustível, o tanque passa por
#   8, 7, 6 e 5 litros, o suficiente para o custo 5 de voltar ao posto 3.
#
# Abordagem: Guloso em uma passada: acumula o saldo total e o saldo desde a
# partida atual. Se o saldo atual fica negativo, a partida passa a ser o
# próximo posto. Se o saldo total for negativo, não há solução.
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------
class Solucao:
    def canCompleteCircuit(self, gas: list[int], cost: list[int]) -> int:
        tanque_total = 0
        tanque_atual = 0
        posicao_de_partida = 0

        for posicao in range(len(gas)):
            saldo_do_posto = gas[posicao] - cost[posicao]
            tanque_total += saldo_do_posto
            tanque_atual += saldo_do_posto

            if tanque_atual < 0:
                # Não é possível chegar até aqui partindo do início atual,
                # então o próximo posto vira o novo candidato de partida
                posicao_de_partida = posicao + 1
                tanque_atual = 0

        # Se a soma total é negativa, não existe solução possível
        return posicao_de_partida if tanque_total >= 0 else -1
