# ---------------------------------------------------------------------------
# 252. Meeting Rooms (Premium)
# https://leetcode.com/problems/meeting-rooms/
#
# Problema: Dado um array de intervalos de reuniões [início, fim], determinar
# se uma pessoa consegue participar de todas, ou seja, se nenhuma se sobrepõe.
#
# Exemplo:
#   Entrada: intervals = [[0,30],[5,10],[15,20]]
#   Saída: false
#
# Abordagem: Ordena por início e verifica se alguma reunião começa antes da
# anterior terminar.
#
# Tempo: O(n log n)
# Espaço: O(n)   (por causa da ordenação)
# ---------------------------------------------------------------------------
class Solucao:
    def canAttendMeetings(self, intervals: list[list[int]]) -> bool:
        reunioes_ordenadas = sorted(intervals, key=lambda reuniao: reuniao[0])

        for indice in range(1, len(reunioes_ordenadas)):
            inicio_atual = reunioes_ordenadas[indice][0]
            fim_anterior = reunioes_ordenadas[indice - 1][1]

            if inicio_atual < fim_anterior:
                return False

        return True
