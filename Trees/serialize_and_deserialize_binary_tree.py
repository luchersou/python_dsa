# ---------------------------------------------------------------------------
# 297. Serialize and Deserialize Binary Tree
# https://leetcode.com/problems/serialize-and-deserialize-binary-tree/
#
# Problema: Projete um algoritmo para serializar uma árvore binária em uma
# string e desserializar essa string de volta para a árvore original
# (o formato da string é livre).
#
# Exemplo:
#   Entrada: root = [1,2,3,null,null,4,5]
#   Saída: [1,2,3,null,null,4,5]
#   Explicação (nesta implementação):
#         1          ->  "1,2,N,N,3,4,N,N,5,N,N"
#        / \
#       2   3
#          / \
#         4   5
#
# Abordagem: Percurso em pré-ordem (raiz, esquerda, direita), marcando os
# filhos vazios com "N". Esses marcadores permitem reconstruir a estrutura
# exata, sem ambiguidade, consumindo os valores na mesma ordem (iterador).
#
# Tempo: serializar O(n); desserializar O(n)   (n = número de nós)
# Espaço: O(n)   (string/lista de valores + pilha de recursão O(h))
# ---------------------------------------------------------------------------


class No:
    """Nó de uma árvore binária."""
 
    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita

class Codificador:
    def serializar(self, raiz):
        valores = []
 
        def percorrer(no):
            if no is None:
                valores.append("N")
                return
 
            valores.append(str(no.valor))
            percorrer(no.esquerda)
            percorrer(no.direita)
 
        percorrer(raiz)
        return ",".join(valores)
 
    def desserializar(self, dados):
        valores = iter(dados.split(","))
 
        def construir():
            valor = next(valores)
 
            if valor == "N":
                return None
 
            no = No(int(valor))
            no.esquerda = construir()
            no.direita = construir()
            return no
 
        return construir()
