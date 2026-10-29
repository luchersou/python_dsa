# ---------------------------------------------------------------------------
# 287. Find the Duplicate Number
# https://leetcode.com/problems/find-the-duplicate-number/
#
# Problema: dado um array com n + 1 inteiros, cada um no intervalo [1, n],
# existe exatamente um número repetido (podendo aparecer várias vezes).
# Retorná-lo sem modificar o array e usando espaço extra constante.
#
# Exemplo:
#   Entrada: nums = [1,3,4,2,2]
#   Saída: 2
#
# Abordagem: tratar o array como uma lista encadeada (o valor de cada posição
# aponta para o índice da próxima). O número repetido faz dois índices
# apontarem pro mesmo lugar, criando um ciclo, como em 141. Linked List Cycle.
# Usamos Tartaruga e Lebre (Floyd) para achar o início do ciclo.
# Também há uma versão simples com conjunto (espaço O(n)).
#
# Tempo: O(n)
# Espaço: O(1) (Floyd); O(n) na versão com conjunto
# ---------------------------------------------------------------------------

def encontrar_numero_duplicado(numeros: list[int]) -> int:
    lento = numeros[0]
    rapido = numeros[0]

    # FASE 1: encontrar um ponto de encontro dentro do ciclo
    while True:
        lento = numeros[lento]
        rapido = numeros[numeros[rapido]]
        if lento == rapido:
            break

    # FASE 2: encontrar o INÍCIO do ciclo (que é o número duplicado)
    # propriedade do algoritmo de Floyd: andando um ponteiro do
    # início e outro do ponto de encontro, na mesma velocidade,
    # eles se encontram exatamente no início do ciclo
    lento = numeros[0]
    while lento != rapido:
        lento = numeros[lento]
        rapido = numeros[rapido]

    return lento



def encontrar_numero_duplicado_simples(numeros: list[int]) -> int:
    """Versão mais simples de entender, com espaço extra O(n)."""
    numeros_vistos = set()
    for numero in numeros:
        if numero in numeros_vistos:
            return numero
        numeros_vistos.add(numero)
