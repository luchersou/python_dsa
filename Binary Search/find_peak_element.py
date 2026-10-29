# ---------------------------------------------------------------------------
# 162. Find Peak Element
# https://leetcode.com/problems/find-peak-element/
#
# Problema: Um pico é um elemento estritamente maior que seus vizinhos. Dado
# 'nums' (com nums[-1] = nums[n] = -infinito), retornar o índice de qualquer
# pico, em O(log n).
#
# Exemplo:
#   Entrada: nums = [1,2,3,1]
#   Saída: 2
#   Explicação: 3 é um pico e a função deve retornar seu índice, 2.
#
# Abordagem: Busca binária comparando nums[meio] com nums[meio + 1]: se está
# descendo, há um pico no meio ou à esquerda; se está subindo, há um pico à
# direita.
#
# Tempo: O(log n)
# Espaço: O(1)
# ---------------------------------------------------------------------------
def find_peak_element(nums: list[int]) -> int:
    esquerda, direita = 0, len(nums) - 1

    while esquerda < direita:
        meio = (esquerda + direita) // 2

        if nums[meio] > nums[meio + 1]:
            # A descida está à direita do meio, então existe
            # um pico em meio ou à esquerda dele
            direita = meio
        else:
            # nums[meio] < nums[meio + 1]: está subindo,
            # então o pico está à direita
            esquerda = meio + 1

    return esquerda
