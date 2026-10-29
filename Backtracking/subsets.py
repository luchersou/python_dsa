# ---------------------------------------------------------------------------
# 78. Subsets
# https://leetcode.com/problems/subsets/
#
# Problema: Dado um array 'nums' de elementos únicos, retornar todos os
# subconjuntos possíveis (o power set), sem subconjuntos repetidos.
#
# Exemplo:
#   Entrada: nums = [1,2,3]
#   Saída: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
#
# Abordagem: Backtracking: todo nó da recursão já é um subconjunto válido e é
# salvo; em seguida tenta adicionar cada número a partir de 'indice_inicial',
# explora e desfaz a escolha.
#
# Tempo: O(n * 2^n)
# Espaço: O(n) de recursão (sem contar a saída)
# ---------------------------------------------------------------------------
def subconjuntos(numeros: list[int]) -> list[list[int]]:
    resultado = []

    def backtrack(indice_inicial: int, subconjunto_atual: list[int]):
        # Toda vez que entramos aqui, o subconjunto atual já é válido -> salva
        resultado.append(subconjunto_atual.copy())

        for indice in range(indice_inicial, len(numeros)):
            # Escolhe o número
            subconjunto_atual.append(numeros[indice])
            # Explora as próximas escolhas a partir do próximo índice
            backtrack(indice + 1, subconjunto_atual)
            # Desfaz a escolha (backtrack)
            subconjunto_atual.pop()

    backtrack(0, [])
    return resultado
