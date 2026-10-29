# ---------------------------------------------------------------------------
# 35. Search Insert Position
# https://leetcode.com/problems/search-insert-position/
#
# Problema: Dado um array ordenado de inteiros distintos e um 'target',
# retornar o índice se o alvo for encontrado; senão, o índice onde ele seria
# inserido mantendo a ordem. Deve ser O(log n).
#
# Exemplo:
#   Entrada: nums = [1,3,5,6], target = 5
#   Saída: 2
#
# Abordagem: Busca binária clássica; se o alvo não for encontrado, o ponteiro
# 'esquerda' termina exatamente na posição de inserção.
#
# Tempo: O(log n)
# Espaço: O(1)
# ---------------------------------------------------------------------------
def search_insert(nums: list[int], target: int) -> int:
    esquerda, direita = 0, len(nums) - 1

    while esquerda <= direita:
        meio = (esquerda + direita) // 2

        if nums[meio] == target:
            return meio
        elif nums[meio] < target:
            esquerda = meio + 1
        else:
            direita = meio - 1

    # Se não achou, 'esquerda' parou exatamente na posição
    # onde o elemento deveria ser inserido
    return esquerda
