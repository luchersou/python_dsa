# ---------------------------------------------------------------------------
# 128. Longest Consecutive Sequence
# https://leetcode.com/problems/longest-consecutive-sequence/
#
# Problema: dado um array não ordenado de inteiros nums, retornar o tamanho
# da maior sequência de elementos consecutivos, em tempo O(n).
#
# Exemplo:
#   Entrada: nums = [100,4,200,1,3,2]
#   Saída: 4
#   Explicação: a maior sequência consecutiva é [1, 2, 3, 4], de tamanho 4.
#
# Abordagem: colocamos tudo num set e só começamos a contar a partir de
# números que iniciam uma sequência (num - 1 não está no set), estendendo
# enquanto num + tamanho existir.
#
# Tempo: O(n)   (cada número é visitado no máximo duas vezes)
# Espaço: O(n)
# ---------------------------------------------------------------------------

def longest_consecutive(nums):
    conjunto = set(nums)
    maior_sequencia = 0
    
    for num in conjunto:
        # Só começa a contar se for o INÍCIO de uma sequência
        # (ou seja, num - 1 não existe no conjunto)
        if num - 1 not in conjunto:
            tamanho_atual = 1
            while num + tamanho_atual in conjunto:
                tamanho_atual += 1
            maior_sequencia = max(maior_sequencia, tamanho_atual)
    
    return maior_sequencia
