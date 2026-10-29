# ---------------------------------------------------------------------------
# 138. Copy List with Random Pointer
# https://leetcode.com/problems/copy-list-with-random-pointer/
#
# Problema: cada nó da lista tem, além de 'proximo', um ponteiro 'aleatorio'
# que aponta para qualquer nó da lista (ou None). Fazer uma cópia profunda da
# lista, incluindo os ponteiros 'aleatorio'.
#
# Exemplo:
#   Entrada: head = [[7,null],[13,0],[11,4],[10,2],[1,0]]
#   Saída: [[7,null],[13,0],[11,4],[10,2],[1,0]]
#
# Abordagem: usar um dicionário para mapear "nó original" -> "nó copiado".
# Primeiro criamos todas as cópias; depois ligamos proximo e aleatorio,
# já sabendo pra qual cópia cada ponteiro original deve apontar.
#
# Tempo: O(n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

class NoComPonteiroAleatorio:
    def __init__(self, valor, proximo=None, aleatorio=None):
        self.valor = valor
        self.proximo = proximo
        self.aleatorio = aleatorio


def copiar_lista_com_ponteiro_aleatorio(cabeca: NoComPonteiroAleatorio) -> NoComPonteiroAleatorio:
    if cabeca is None:
        return None

    original_para_copia = {}

    # PASSO 1: cria todos os nós copiados (só com o valor, sem ligações ainda)
    atual = cabeca
    while atual is not None:
        original_para_copia[atual] = NoComPonteiroAleatorio(valor=atual.valor)
        atual = atual.proximo

    # PASSO 2: agora liga proximo e aleatorio de cada cópia
    atual = cabeca
    while atual is not None:
        copia_atual = original_para_copia[atual]
        copia_atual.proximo = original_para_copia.get(atual.proximo)
        copia_atual.aleatorio = original_para_copia.get(atual.aleatorio)
        atual = atual.proximo

    return original_para_copia[cabeca]
