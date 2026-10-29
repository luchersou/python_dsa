# ---------------------------------------------------------------------------
# 1299. Replace Elements with Greatest Element on Right Side
# https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/
#
# Problema: dado um array arr, substituir cada elemento pelo maior elemento
# entre os que estão à sua direita, e o último elemento por -1.
#
# Exemplo:
#   Entrada: arr = [17,18,5,4,6,1]
#   Saída: [18,6,6,6,1,-1]
#   Explicação: índice 0 -> maior à direita é 18; índice 1 -> 6; índice 2 ->
#   6; índice 3 -> 6; índice 4 -> 1; índice 5 -> não há ninguém, então -1.
#
# Abordagem: percorremos de trás pra frente mantendo o maior valor visto até
# agora (começando em -1); cada posição recebe esse máximo antes de ele ser
# atualizado com o valor atual.
#
# Tempo: O(n)
# Espaço: O(n) para o array de resultado
# ---------------------------------------------------------------------------

def replace_elements(arr):
    resultado = [0] * len(arr)
    maior_ate_agora = -1
    
    # Percorre de trás pra frente
    for i in range(len(arr) - 1, -1, -1):
        resultado[i] = maior_ate_agora
        maior_ate_agora = max(maior_ate_agora, arr[i])
    
    return resultado
