# ---------------------------------------------------------------------------
# 621. Task Scheduler
# https://leetcode.com/problems/task-scheduler/
#
# Problema: dadas tarefas (letras) e um intervalo n, cada tarefa leva 1 unidade
# de tempo e tarefas iguais precisam de pelo menos n unidades entre si (a CPU
# pode ficar ociosa). Retornar o menor tempo total para executar todas.
#
# Exemplo:
#   Entrada: tasks = ["A","A","A","B","B","B"], n = 2
#   Saída: 8
#   Explicação: uma sequência possível é
#   A -> B -> ocioso -> A -> B -> ocioso -> A -> B.
#
# Abordagem: simulação. Max-heap com as contagens restantes; a cada unidade de
# tempo executamos a tarefa mais frequente disponível e a colocamos numa fila
# de espera até poder voltar ao heap.
#
# Versão otimizada (menor_tempo_total_otimizado): fórmula. A tarefa mais
# frequente (f vezes) cria f - 1 blocos de tamanho n + 1, mais uma última
# rodada com as tarefas empatadas em f. Se sobrar tarefa demais para caber
# nos buracos, não há ociosidade e a resposta é a própria quantidade.
#
# Tempo: menor_tempo_total: O(t + T); menor_tempo_total_otimizado: O(t)
#        (t = quantidade de tarefas, T = tempo total retornado;
#        o heap tem no máximo 26 tarefas distintas)
# Espaço: O(1)   (no máximo 26 tarefas distintas no heap, fila e contagem)
# ---------------------------------------------------------------------------

import heapq
from collections import Counter, deque


class Solucao:
    def menor_tempo_total(self, tarefas: list[str], tempo_de_espera: int) -> int:
        contagem_por_tarefa = Counter(tarefas)

        # max-heap com as contagens (negativas, pelo truque de sempre)
        heap_maximo = [-contagem for contagem in contagem_por_tarefa.values()]
        heapq.heapify(heap_maximo)

        fila_de_espera = deque()  # guarda tuplas (contagem_restante, momento_em_que_pode_voltar_ao_heap)
        tempo_atual = 0

        while heap_maximo or fila_de_espera:
            tempo_atual += 1

            if heap_maximo:
                contagem_restante = -heapq.heappop(heap_maximo) - 1  # executa uma unidade dessa tarefa
                if contagem_restante > 0:
                    momento_de_retorno = tempo_atual + tempo_de_espera
                    fila_de_espera.append((contagem_restante, momento_de_retorno))

            # tarefas que já cumpriram o tempo de espera voltam para o heap
            if fila_de_espera and fila_de_espera[0][1] == tempo_atual:
                contagem_restante, _ = fila_de_espera.popleft()
                heapq.heappush(heap_maximo, -contagem_restante)

        return tempo_atual

    def menor_tempo_total_otimizado(self, tarefas: list[str], tempo_de_espera: int) -> int:
        contagem_por_tarefa = Counter(tarefas)

        maior_frequencia = max(contagem_por_tarefa.values())
        # quantas tarefas empatam na maior frequência (formam a última rodada)
        tarefas_com_maior_frequencia = sum(
            1 for contagem in contagem_por_tarefa.values() if contagem == maior_frequencia
        )

        # f - 1 blocos completos de tamanho n + 1, mais a última rodada
        tempo_com_ociosidade = (maior_frequencia - 1) * (tempo_de_espera + 1) + tarefas_com_maior_frequencia

        # se as tarefas não cabem nos blocos, não sobra ociosidade nenhuma
        return max(len(tarefas), tempo_com_ociosidade)
