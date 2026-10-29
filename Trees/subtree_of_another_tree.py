# ---------------------------------------------------------------------------
# 572. Subtree of Another Tree
# https://leetcode.com/problems/subtree-of-another-tree/
#
# Problema: Dadas as raízes de duas árvores binárias root e subRoot, retorne
# true se existe uma subárvore de root com a mesma estrutura e os mesmos
# valores de subRoot (a própria root também conta como subárvore).
#
# Exemplo:
#   Entrada: root = [3,4,5,1,2], subRoot = [4,1,2]
#   Saída: true
#
# Abordagem: Para cada nó de raiz, verificamos se a árvore a partir dele é
# exatamente igual a sub_raiz (usando sao_iguais, do exercício 100).
#
# Versão otimizada (e_subarvore_otimizado): serializamos as duas árvores em
# pré-ordem com marcadores de vazio (None) e procuramos a sequência de
# sub_raiz dentro da de raiz com KMP, em tempo linear.
#
# Tempo: e_subarvore: O(n * m); e_subarvore_otimizado: O(n + m)
#        (n = nós de raiz, m = nós de sub_raiz)
# Espaço: e_subarvore: O(h); e_subarvore_otimizado: O(n + m)
#         (h = altura de raiz, pilha de recursão)
# ---------------------------------------------------------------------------


class No:
    """Nó de uma árvore binária."""
 
    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita


def sao_iguais(raiz1, raiz2):
    """Mesma função do 100. Same Tree: compara estrutura e valores."""
    if raiz1 is None and raiz2 is None:
        return True

    if raiz1 is None or raiz2 is None:
        return False

    if raiz1.valor != raiz2.valor:
        return False

    return (
        sao_iguais(raiz1.esquerda, raiz2.esquerda)
        and sao_iguais(raiz1.direita, raiz2.direita)
    )


def e_subarvore(raiz, sub_raiz):
    if sub_raiz is None:
        return True
 
    if raiz is None:
        return False
 
    if sao_iguais(raiz, sub_raiz):
        return True
 
    return e_subarvore(raiz.esquerda, sub_raiz) or e_subarvore(raiz.direita, sub_raiz)


def serializar_preordem(raiz):
    """Pré-ordem com None marcando filhos vazios (define a forma exata)."""
    sequencia = []

    def percorrer(no):
        if no is None:
            sequencia.append(None)
            return

        sequencia.append(no.valor)
        percorrer(no.esquerda)
        percorrer(no.direita)

    percorrer(raiz)
    return sequencia


def e_subarvore_otimizado(raiz, sub_raiz):
    texto = serializar_preordem(raiz)
    padrao = serializar_preordem(sub_raiz)

    # Tabela de prefixo do KMP: maior prefixo próprio de padrao[:i + 1]
    # que também é sufixo dele.
    prefixo = [0] * len(padrao)
    tamanho = 0
    for i in range(1, len(padrao)):
        while tamanho > 0 and padrao[i] != padrao[tamanho]:
            tamanho = prefixo[tamanho - 1]
        if padrao[i] == padrao[tamanho]:
            tamanho += 1
        prefixo[i] = tamanho

    # Busca do padrão no texto sem nunca voltar o índice do texto.
    casados = 0
    for item in texto:
        while casados > 0 and item != padrao[casados]:
            casados = prefixo[casados - 1]
        if item == padrao[casados]:
            casados += 1
        if casados == len(padrao):
            return True

    return False
