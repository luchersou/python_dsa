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
# Versão otimizada (daily_temperatures_otimizado): percorre de trás para
# frente e usa o próprio resultado para pular de dia mais quente em dia mais
# quente, sem pilha.
#
# Tempo: O(n)
# Espaço: daily_temperatures: O(n); daily_temperatures_otimizado: O(1)
#         (sem contar a saída)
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


def daily_temperatures_otimizado(temperatures):
    quantidade_dias = len(temperatures)
    resultado = [0] * quantidade_dias
    maior_temperatura_a_direita = float('-inf')

    for dia_atual in range(quantidade_dias - 1, -1, -1):
        temperatura_atual = temperatures[dia_atual]

        # Nenhum dia à direita é mais quente: a resposta fica 0
        if temperatura_atual >= maior_temperatura_a_direita:
            maior_temperatura_a_direita = temperatura_atual
            continue

        # Pula usando as respostas já calculadas até achar um dia mais quente
        dias_de_espera = 1
        while temperatures[dia_atual + dias_de_espera] <= temperatura_atual:
            dias_de_espera += resultado[dia_atual + dias_de_espera]

        resultado[dia_atual] = dias_de_espera

    return resultado
