# ---------------------------------------------------------------------------
# 238. Product of Array Except Self
# https://leetcode.com/problems/product-of-array-except-self/
#
# Problema: dado um array nums, retornar answer onde answer[i] é o produto de
# todos os elementos de nums exceto nums[i], em O(n) e sem usar divisão.
#
# Exemplo:
#   Entrada: nums = [1,2,3,4]
#   Saída: [24,12,8,6]
#
# Abordagem: primeira passada guarda em resultado[i] o produto de tudo à
# esquerda de i; segunda passada (de trás pra frente) multiplica pelo
# produto de tudo à direita de i.
#
# Tempo: O(n)
# Espaço: O(1) extra (além do array de resposta)
# ---------------------------------------------------------------------------

def product_except_self(nums):
    n = len(nums)
    resultado = [1] * n
    
    # Passo 1: produto de tudo que vem ANTES do índice i
    produto_esquerda = 1
    for i in range(n):
        resultado[i] = produto_esquerda
        produto_esquerda *= nums[i]
    
    # Passo 2: multiplica pelo produto de tudo que vem DEPOIS do índice i
    produto_direita = 1
    for i in range(n - 1, -1, -1):
        resultado[i] *= produto_direita
        produto_direita *= nums[i]
    
    return resultado
