# -----------------------------------------------------------------------------
# 11. Container With Most Water
# https://leetcode.com/problems/container-with-most-water/
#
# Problema: Dado um array height onde cada valor é a altura de uma linha
# vertical, escolher duas linhas que, junto com o eixo x, formem o recipiente
# que armazena a maior quantidade de água. Retornar essa área máxima.
#
# Exemplo:
#   Entrada: height = [1,8,6,2,5,4,8,3,7]
#   Saída: 49
#   Explicação: As linhas de altura 8 (índice 1) e 7 (índice 8) formam a área
#               máxima: min(8, 7) * (8 - 1) = 49.
#
# Abordagem: Dois ponteiros nas extremidades; calcula a área atual e move o
# ponteiro da linha mais baixa, pois só ele pode levar a uma área maior.
#
# Tempo: O(n)
# Espaço: O(1)
# -----------------------------------------------------------------------------

def max_area(altura: list[int]) -> int:
    esquerda, direita = 0, len(altura) - 1
    maior_area = 0
    
    while esquerda < direita:
        largura = direita - esquerda
        altura_limite = min(altura[esquerda], altura[direita])
        area_atual = largura * altura_limite
        
        maior_area = max(maior_area, area_atual)
        
        # Move o ponteiro da menor altura — é o único que pode melhorar
        if altura[esquerda] < altura[direita]:
            esquerda += 1
        else:
            direita -= 1
    
    return maior_area
