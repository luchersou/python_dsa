# ---------------------------------------------------------------------------
# 155. Min Stack
# https://leetcode.com/problems/min-stack/
#
# Problema: projetar uma pilha que suporte push, pop, top e recuperar o
# elemento mínimo, todas em tempo constante.
#
# Exemplo:
#   Entrada: ["MinStack","push","push","push","getMin","pop","top","getMin"]
#            [[],[-2],[0],[-3],[],[],[],[]]
#   Saída: [null,null,null,null,-3,null,0,-2]
#   Explicação: push(-2), push(0), push(-3); getMin() -> -3; pop();
#   top() -> 0; getMin() -> -2.
#
# Abordagem: duas pilhas paralelas; a segunda guarda, para cada posição, o
# mínimo de todos os valores até ali.
#
# Tempo: O(1) por push/pop/top/get_min
# Espaço: O(n)
# ---------------------------------------------------------------------------

class MinStack:
    def __init__(self):
        self.pilha_valores = []
        self.pilha_minimos = []

    def push(self, valor):
        self.pilha_valores.append(valor)

        # O topo da pilha de mínimos é sempre o menor valor "ativo" até agora
        if not self.pilha_minimos or valor <= self.pilha_minimos[-1]:
            self.pilha_minimos.append(valor)
        else:
            self.pilha_minimos.append(self.pilha_minimos[-1])

    def pop(self):
        self.pilha_valores.pop()
        self.pilha_minimos.pop()

    def top(self):
        return self.pilha_valores[-1]

    def get_min(self):
        return self.pilha_minimos[-1]
