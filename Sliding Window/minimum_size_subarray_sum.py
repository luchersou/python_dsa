# ---------------------------------------------------------------------------
# 209. Minimum Size Subarray Sum
# https://leetcode.com/problems/minimum-size-subarray-sum/
#
# Problema: dado um array de inteiros positivos nums e um inteiro target,
# retornar o tamanho mínimo de um subarray cuja soma seja >= target, ou 0
# se não existir.
#
# Exemplo:
#   Entrada: target = 7, nums = [2,3,1,2,4,3]
#   Saída: 2
#   Explicação: o subarray [4,3] tem o menor tamanho sob a restrição.
#
# Abordagem: janela deslizante; expande pela direita somando, e enquanto a
# soma for >= target registra o tamanho e encolhe pela esquerda.
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------

def min_sub_array_len(target, nums):
    esquerda = 0
    soma_atual = 0
    menor_tamanho = float('inf')

    for direita in range(len(nums)):
        soma_atual += nums[direita]

        # Enquanto a soma for suficiente, tenta encolher a janela pela esquerda
        while soma_atual >= target:
            tamanho_atual = direita - esquerda + 1
            menor_tamanho = min(menor_tamanho, tamanho_atual)

            soma_atual -= nums[esquerda]
            esquerda += 1

    return menor_tamanho if menor_tamanho != float('inf') else 0
