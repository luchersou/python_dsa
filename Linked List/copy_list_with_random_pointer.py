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
# Versão otimizada (copiar_lista_com_ponteiro_aleatorio_otimizado): sem
# dicionário. Intercalamos cada cópia logo após seu original
# (A -> A' -> B -> B'), assim a cópia de X é sempre X.proximo; ligamos os
# 'aleatorio' e depois separamos as duas listas, restaurando a original.
#
# Tempo: O(n)
# Espaço: copiar_lista_com_ponteiro_aleatorio: O(n);
#         copiar_lista_com_ponteiro_aleatorio_otimizado: O(1) extra
#         (além dos nós copiados)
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


def copiar_lista_com_ponteiro_aleatorio_otimizado(cabeca: NoComPonteiroAleatorio) -> NoComPonteiroAleatorio:
    if cabeca is None:
        return None

    # PASSO 1: cria cada cópia logo depois do seu original: A -> A' -> B -> B' ...
    atual = cabeca
    while atual is not None:
        copia = NoComPonteiroAleatorio(valor=atual.valor, proximo=atual.proximo)
        atual.proximo = copia
        atual = copia.proximo

    # PASSO 2: a cópia de qualquer nó X é X.proximo, então
    # o aleatorio da cópia é a cópia do aleatorio original
    atual = cabeca
    while atual is not None:
        if atual.aleatorio is not None:
            atual.proximo.aleatorio = atual.aleatorio.proximo
        atual = atual.proximo.proximo

    # PASSO 3: separa as duas listas, deixando a original como era
    cabeca_da_copia = cabeca.proximo
    atual = cabeca
    while atual is not None:
        copia = atual.proximo
        atual.proximo = copia.proximo
        copia.proximo = copia.proximo.proximo if copia.proximo is not None else None
        atual = atual.proximo

    return cabeca_da_copia
