# ---------------------------------------------------------------------------
# 46. Permutations
# https://leetcode.com/problems/permutations/
#
# Problema: Dado um array 'nums' de inteiros distintos, retornar todas as
# permutações possíveis (em qualquer ordem).
#
# Exemplo:
#   Entrada: nums = [1,2,3]
#   Saída: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
#
# Abordagem: Backtracking com um vetor 'numeros_usados': a cada nível escolhe
# um número ainda não usado, explora e desfaz a escolha. Quando a permutação
# atual tem tamanho n, salva uma cópia.
#
# Tempo: O(n * n!)
# Espaço: O(n) (recursão + permutação atual + marcadores; sem contar a saída)
# ---------------------------------------------------------------------------
def permutacoes(numeros: list[int]) -> list[list[int]]:
    resultado = []
    permutacao_atual = []
    numeros_usados = [False] * len(numeros)

    def backtrack():
        # Se a permutação atual já tem o tamanho da lista original, está completa
        if len(permutacao_atual) == len(numeros):
            resultado.append(permutacao_atual.copy())
            return

        for indice in range(len(numeros)):
            if numeros_usados[indice]:
                continue  # pula números já usados nessa permutação

            # Escolhe
            numeros_usados[indice] = True
            permutacao_atual.append(numeros[indice])

            # Explora
            backtrack()

            # Desfaz (backtrack)
            permutacao_atual.pop()
            numeros_usados[indice] = False

    backtrack()
    return resultado
