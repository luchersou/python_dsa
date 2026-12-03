// ---------------------------------------------------------------------------
// 380. Insert Delete GetRandom O(1)
// https://leetcode.com/problems/insert-delete-getrandom-o1/
//
// Versão em TypeScript de insert_delete_getrandom_o1.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Map no lugar do dicionário; random.choice
// vira valores[Math.floor(Math.random() * valores.length)].
//
// Tempo: O(1) em média por insert/remove/getRandom
// Espaço: O(n)
// ---------------------------------------------------------------------------

export class RandomizedSet {
    private valores: number[];
    private indiceDoValor: Map<number, number>;

    constructor() {
        this.valores = [];
        this.indiceDoValor = new Map<number, number>();
    }

    insert(val: number): boolean {
        if (this.indiceDoValor.has(val)) {
            return false;
        }

        this.indiceDoValor.set(val, this.valores.length);
        this.valores.push(val);
        return true;
    }

    remove(val: number): boolean {
        const indiceRemovido = this.indiceDoValor.get(val);
        if (indiceRemovido === undefined) {
            return false;
        }

        // Move o último elemento para a posição do que será removido
        const ultimoValor = this.valores[this.valores.length - 1];

        this.valores[indiceRemovido] = ultimoValor;
        this.indiceDoValor.set(ultimoValor, indiceRemovido);

        this.valores.pop();
        this.indiceDoValor.delete(val);
        return true;
    }

    getRandom(): number {
        return this.valores[Math.floor(Math.random() * this.valores.length)];
    }
}
