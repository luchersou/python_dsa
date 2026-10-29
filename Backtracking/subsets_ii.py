# ---------------------------------------------------------------------------
# 90. Subsets II
# https://leetcode.com/problems/subsets-ii/
#
# Problema: Dado um array 'nums' que pode conter duplicatas, retornar todos
# os subconjuntos possíveis (power set) sem subconjuntos repetidos.
#
# Exemplo:
#   Entrada: nums = [1,2,2]
#   Saída: [[],[1],[1,2],[1,2,2],[2],[2,2]]
#
# Abordagem: Ordena para agrupar duplicatas e faz o backtracking de Subsets,
# pulando um número quando ele é igual ao anterior no MESMO nível da recursão
# (só a primeira ocorrência de cada valor inicia um ramo).
#
# Tempo: O(n * 2^n)   (inclui ordenação O(n log n))
# Espaço: O(n) (cópia ordenada + recursão, sem contar a saída)
# ---------------------------------------------------------------------------
def subconjuntos_com_duplicatas(numeros: list[int]) -> list[list[int]]:
    numeros_ordenados = sorted(numeros)  # ordenar ajuda a agrupar duplicatas
    resultado = []

    def backtrack(indice_inicial: int, subconjunto_atual: list[int]):
        resultado.append(subconjunto_atual.copy())

        for indice in range(indice_inicial, len(numeros_ordenados)):
            # Pula duplicatas no MESMO nível de recursão, exceto a primeira ocorrência
            eh_duplicata = indice > indice_inicial and numeros_ordenados[indice] == numeros_ordenados[indice - 1]
            if eh_duplicata:
                continue

            subconjunto_atual.append(numeros_ordenados[indice])
            backtrack(indice + 1, subconjunto_atual)
            subconjunto_atual.pop()

    backtrack(0, [])
    return resultado
