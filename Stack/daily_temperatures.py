# ---------------------------------------------------------------------------
# 739. Daily Temperatures
# https://leetcode.com/problems/daily-temperatures/
#
# Problema: dado um array temperatures, retornar answer onde answer[i] é
# quantos dias é preciso esperar após o dia i para uma temperatura mais
# quente (0 se não houver).
#
# Exemplo:
#   Entrada: temperatures = [73,74,75,71,69,72,76,73]
#   Saída: [1,1,4,2,1,1,0,0]
#
# Abordagem: pilha monotônica de índices de dias ainda sem resposta; quando
# o dia atual é mais quente que o topo, desempilha e preenche a distância.
#
# Tempo: O(n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

def daily_temperatures(temperatures):
    resultado = [0] * len(temperatures)
    pilha_indices = []  # guarda índices de dias esperando por um dia mais quente

    for dia_atual, temperatura_atual in enumerate(temperatures):
        # Enquanto o dia atual for mais quente que o topo da pilha, resolve o topo
        while pilha_indices and temperatura_atual > temperatures[pilha_indices[-1]]:
            dia_anterior = pilha_indices.pop()
            resultado[dia_anterior] = dia_atual - dia_anterior

        pilha_indices.append(dia_atual)

    return resultado
