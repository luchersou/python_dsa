# ---------------------------------------------------------------------------
# 410. Split Array Largest Sum
# https://leetcode.com/problems/split-array-largest-sum/
#
# Problema: Dado um array 'nums' e um inteiro 'k', dividir 'nums' em k
# subarrays contíguos não vazios de forma a minimizar a maior soma entre
# eles. Retornar essa maior soma mínima.
#
# Exemplo:
#   Entrada: nums = [7,2,5,10,8], k = 2
#   Saída: 18
#   Explicação: A melhor divisão é [7,2,5] e [10,8], em que a maior soma
#   entre os dois subarrays é apenas 18.
#
# Abordagem: Em vez de procurar a divisão, buscamos a RESPOSTA: qual é a
# menor soma máxima permitida que ainda deixa dividir o array em no máximo k
# partes? Limite inferior: o maior elemento; limite superior: a soma de tudo.
# Para cada candidato, contamos de forma gulosa quantas partes precisamos.
#
# Tempo: O(n * log(soma total))
# Espaço: O(1)
# ---------------------------------------------------------------------------
def split_array(nums: list[int], k: int) -> int:
    def partes_necessarias(soma_maxima: int) -> int:
        # Vai enchendo a parte atual até estourar o limite, aí abre outra
        partes = 1
        soma_parte_atual = 0

        for numero in nums:
            if soma_parte_atual + numero > soma_maxima:
                partes += 1
                soma_parte_atual = 0
            soma_parte_atual += numero

        return partes

    esquerda, direita = max(nums), sum(nums)

    while esquerda < direita:
        meio = (esquerda + direita) // 2

        if partes_necessarias(meio) <= k:
            # Esse limite funciona; tenta um limite menor
            direita = meio
        else:
            # Limite pequeno demais, precisaria de mais de k partes
            esquerda = meio + 1

    return esquerda
