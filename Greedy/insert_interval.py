# ---------------------------------------------------------------------------
# 57. Insert Interval
# https://leetcode.com/problems/insert-interval/
#
# Problema: Dada uma lista de intervalos ordenados e sem sobreposição, inserir
# newInterval mantendo a lista ordenada e mesclando as sobreposições.
#
# Exemplo:
#   Entrada: intervals = [[1,3],[6,9]], newInterval = [2,5]
#   Saída: [[1,5],[6,9]]
#
# Abordagem: Percorre em três fases: (1) intervalos que terminam antes do
# novo começar entram como estão; (2) os que se sobrepõem ao novo são
# mesclados com ele; (3) os que começam depois do novo terminar entram como
# estão.
#
# Tempo: O(n)
# Espaço: O(n)   (para o resultado)
# ---------------------------------------------------------------------------
class Solucao:
    def insert(self, intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
        resultado = []
        novo_inicio, novo_fim = newInterval
        indice = 0

        while indice < len(intervals) and intervals[indice][1] < novo_inicio:
            resultado.append(intervals[indice])
            indice += 1

        while indice < len(intervals) and intervals[indice][0] <= novo_fim:
            novo_inicio = min(novo_inicio, intervals[indice][0])
            novo_fim = max(novo_fim, intervals[indice][1])
            indice += 1
        resultado.append([novo_inicio, novo_fim])

        resultado.extend(intervals[indice:])

        return resultado
