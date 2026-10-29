# ---------------------------------------------------------------------------
# 213. House Robber II
# https://leetcode.com/problems/house-robber-ii/
#
# Problema: igual ao House Robber (não roubar casas adjacentes), mas as casas
# estão em círculo: a primeira e a última são vizinhas.
#
# Exemplo:
#   Entrada: nums = [2,3,2]
#   Saída: 3
#   Explicação: não dá para roubar a casa 1 (dinheiro = 2) e a casa 3
#               (dinheiro = 2), pois são adjacentes.
#
# Abordagem: nunca podemos roubar a primeira e a última juntas. Resolvemos o
# House Robber normal duas vezes (sem a última casa e sem a primeira) e
# pegamos o maior.
#
# Versão otimizada (robOtimizado): em vez de fatiar nums[:-1] e nums[1:],
# passamos o intervalo de índices [inicio, fim) para o House Robber normal,
# então nenhuma cópia do array é criada.
#
# Tempo: O(n)
# Espaço: rob: O(n)   (as fatias nums[:-1] e nums[1:] criam cópias)
#         robOtimizado: O(1)
# ---------------------------------------------------------------------------
class Solucao:
    def rob(self, nums: list[int]) -> int:
        if len(nums) == 1:
            return nums[0]

        sem_a_ultima = self._roubar_em_linha(nums[:-1])
        sem_a_primeira = self._roubar_em_linha(nums[1:])

        return max(sem_a_ultima, sem_a_primeira)

    def _roubar_em_linha(self, casas: list[int]) -> int:
        melhor_dois_atras = 0
        melhor_um_atras = 0

        for dinheiro_da_casa in casas:
            melhor_atual = max(dinheiro_da_casa + melhor_dois_atras, melhor_um_atras)
            melhor_dois_atras = melhor_um_atras
            melhor_um_atras = melhor_atual

        return melhor_um_atras

    def robOtimizado(self, nums: list[int]) -> int:
        if len(nums) == 1:
            return nums[0]

        # Intervalos de índices em vez de fatias: nenhuma cópia do array
        sem_a_ultima = self._roubar_intervalo(nums, 0, len(nums) - 1)
        sem_a_primeira = self._roubar_intervalo(nums, 1, len(nums))

        return max(sem_a_ultima, sem_a_primeira)

    def _roubar_intervalo(self, nums: list[int], inicio: int, fim: int) -> int:
        melhor_dois_atras = 0
        melhor_um_atras = 0

        for i in range(inicio, fim):
            melhor_atual = max(nums[i] + melhor_dois_atras, melhor_um_atras)
            melhor_dois_atras = melhor_um_atras
            melhor_um_atras = melhor_atual

        return melhor_um_atras
