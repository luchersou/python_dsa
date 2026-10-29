# -----------------------------------------------------------------------------
# 42. Trapping Rain Water
# https://leetcode.com/problems/trapping-rain-water/
#
# Problema: Dados n inteiros não negativos representando um mapa de elevação
# (largura 1 por barra), calcular quanta água pode ficar retida após a chuva.
#
# Exemplo:
#   Entrada: height = [0,1,0,2,1,0,1,3,2,1,2,1]
#   Saída: 6
#   Explicação: O mapa de elevação [0,1,0,2,1,0,1,3,2,1,2,1] retém 6 unidades
#               de água da chuva.
#
# Abordagem: Dois ponteiros com o máximo à esquerda e à direita; avança o lado
# de menor máximo, pois a água sobre ele é limitada por esse máximo
# (água = máximo do lado - altura atual).
#
# Tempo: O(n)
# Espaço: O(1)
# -----------------------------------------------------------------------------

def trap(altura: list[int]) -> int:
    if not altura:
        return 0
    
    esquerda, direita = 0, len(altura) - 1
    max_esquerda, max_direita = altura[esquerda], altura[direita]
    agua_total = 0
    
    while esquerda < direita:
        if max_esquerda < max_direita:
            esquerda += 1
            max_esquerda = max(max_esquerda, altura[esquerda])
            agua_total += max_esquerda - altura[esquerda]
        else:
            direita -= 1
            max_direita = max(max_direita, altura[direita])
            agua_total += max_direita - altura[direita]
    
    return agua_total
