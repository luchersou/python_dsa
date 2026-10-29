# ---------------------------------------------------------------------------
# 435. Non-overlapping Intervals
# https://leetcode.com/problems/non-overlapping-intervals/
#
# Problema: Dado um array de intervalos, retornar o número mínimo de
# intervalos a remover para que os restantes não se sobreponham.
#
# Exemplo:
#   Entrada: intervals = [[1,2],[2,3],[3,4],[1,3]]
#   Saída: 1
#   Explicação: Removendo [1,3], os intervalos restantes não se sobrepõem.
#
# Abordagem: Guloso: ordena por fim e mantém sempre o intervalo que termina
# primeiro; todo intervalo que começa antes do fim do último mantido é
# removido.
#
# Tempo: O(n log n)
# Espaço: O(n)   (cópia ordenada)
# ---------------------------------------------------------------------------
class Solucao:
    def eraseOverlapIntervals(self, intervals: list[list[int]]) -> int:
        intervalos_ordenados = sorted(intervals, key=lambda intervalo: intervalo[1])
        quantidade_removidos = 0
        fim_do_ultimo_mantido = intervalos_ordenados[0][1]

        for inicio, fim in intervalos_ordenados[1:]:
            if inicio < fim_do_ultimo_mantido:
                # Sobrepõe o último intervalo mantido: remove o atual
                quantidade_removidos += 1
            else:
                # Não sobrepõe: mantém e atualiza a referência
                fim_do_ultimo_mantido = fim

        return quantidade_removidos
