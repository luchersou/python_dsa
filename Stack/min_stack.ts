// ---------------------------------------------------------------------------
// 155. Min Stack
// https://leetcode.com/problems/min-stack/
//
// Versão em TypeScript de min_stack.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(1) por push/pop/top/getMin
// Espaço: O(n)
// ---------------------------------------------------------------------------
export class MinStack {
    private pilhaValores: number[];
    private pilhaMinimos: number[];

    constructor() {
        this.pilhaValores = [];
        this.pilhaMinimos = [];
    }

    push(valor: number): void {
        this.pilhaValores.push(valor);

        // O topo da pilha de mínimos é sempre o menor valor "ativo" até agora
        if (
            this.pilhaMinimos.length === 0 ||
            valor <= this.pilhaMinimos[this.pilhaMinimos.length - 1]
        ) {
            this.pilhaMinimos.push(valor);
        } else {
            this.pilhaMinimos.push(this.pilhaMinimos[this.pilhaMinimos.length - 1]);
        }
    }

    pop(): void {
        this.pilhaValores.pop();
        this.pilhaMinimos.pop();
    }

    top(): number {
        return this.pilhaValores[this.pilhaValores.length - 1];
    }

    getMin(): number {
        return this.pilhaMinimos[this.pilhaMinimos.length - 1];
    }
}
