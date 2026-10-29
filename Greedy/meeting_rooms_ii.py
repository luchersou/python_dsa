# ---------------------------------------------------------------------------
# 253. Meeting Rooms II (Premium)
# https://leetcode.com/problems/meeting-rooms-ii/
#
# Problema: Dado um array de intervalos de reuniões [início, fim], retornar o
# número mínimo de salas de reunião necessárias.
#
# Exemplo:
#   Entrada: intervals = [[0,30],[5,10],[15,20]]
#   Saída: 2
#
# Abordagem: Separa inícios e fins e ordena cada lista. Percorre os inícios:
# se alguma reunião já terminou até esse momento, reaproveita a sala dela;
# senão, precisa de uma sala nova.
#
# Tempo: O(n log n)
# Espaço: O(n)
# ---------------------------------------------------------------------------
class Solucao:
    def minMeetingRooms(self, intervals: list[list[int]]) -> int:
        inicios = sorted(reuniao[0] for reuniao in intervals)
        fins = sorted(reuniao[1] for reuniao in intervals)

        salas_necessarias = 0
        indice_fim = 0

        for inicio in inicios:
            if inicio >= fins[indice_fim]:
                # Uma reunião terminou: a sala dela fica livre para esta
                indice_fim += 1
            else:
                salas_necessarias += 1

        return salas_necessarias
