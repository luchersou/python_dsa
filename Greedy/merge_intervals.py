# ---------------------------------------------------------------------------
# 56. Merge Intervals
# https://leetcode.com/problems/merge-intervals/
#
# Problema: Dado um array de intervalos [início, fim], mesclar todos os que se
# sobrepõem e retornar a lista de intervalos sem sobreposição que cobre todos
# os intervalos da entrada.
#
# Exemplo:
#   Entrada: intervals = [[1,3],[2,6],[8,10],[15,18]]
#   Saída: [[1,6],[8,10],[15,18]]
#   Explicação: Como [1,3] e [2,6] se sobrepõem, são mesclados em [1,6].
#
# Abordagem: Ordena por início e percorre: se o intervalo atual começa antes
# do fim do último mesclado, estende esse fim; senão, adiciona um novo
# intervalo.
#
# Tempo: O(n log n)
# Espaço: O(n)
# ---------------------------------------------------------------------------
class Solucao:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        intervalos_ordenados = sorted(intervals, key=lambda intervalo: intervalo[0])
        intervalos_mesclados = [intervalos_ordenados[0]]

        for inicio, fim in intervalos_ordenados[1:]:
            ultimo_inicio, ultimo_fim = intervalos_mesclados[-1]

            if inicio <= ultimo_fim:
                # Há sobreposição: estende o fim do último intervalo se necessário
                intervalos_mesclados[-1][1] = max(ultimo_fim, fim)
            else:
                # Não há sobreposição: adiciona como um novo intervalo
                intervalos_mesclados.append([inicio, fim])

        return intervalos_mesclados
