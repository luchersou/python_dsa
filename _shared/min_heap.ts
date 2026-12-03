// ---------------------------------------------------------------------------
// MinHeap genérico
//
// O JavaScript não tem equivalente ao heapq do Python, então os problemas que
// usam heap em TypeScript importam esta classe.
//
// A ordem vem da função 'comparar' (mesma convenção do Array.prototype.sort):
//   - negativo: 'a' sai antes de 'b'
//   - min-heap de números: new MinHeap<number>((a, b) => a - b)
//   - max-heap de números: new MinHeap<number>((a, b) => b - a)
//   - por campo/tupla:     new MinHeap<[number, number]>((a, b) => a[0] - b[0])
//
// Tempo: inserir/remover O(log n); topo/tamanho O(1);
//        construir a partir de uma lista O(n) (heapify)
// Espaço: O(n)
// ---------------------------------------------------------------------------

export class MinHeap<T> {
    private readonly itens: T[];
    private readonly comparar: (a: T, b: T) => number;

    constructor(comparar: (a: T, b: T) => number, itensIniciais: T[] = []) {
        this.comparar = comparar;
        this.itens = [...itensIniciais];

        // heapify: desce cada nó interno, do último até a raiz
        for (let i = Math.floor(this.itens.length / 2) - 1; i >= 0; i--) {
            this.descer(i);
        }
    }

    tamanho(): number {
        return this.itens.length;
    }

    estaVazio(): boolean {
        return this.itens.length === 0;
    }

    // Equivalente a heap[0] no Python
    topo(): T | undefined {
        return this.itens[0];
    }

    // Equivalente a heapq.heappush
    inserir(valor: T): void {
        this.itens.push(valor);
        this.subir(this.itens.length - 1);
    }

    // Equivalente a heapq.heappop
    remover(): T | undefined {
        if (this.itens.length === 0) {
            return undefined;
        }

        const topo = this.itens[0];
        const ultimo = this.itens.pop()!;

        if (this.itens.length > 0) {
            this.itens[0] = ultimo;
            this.descer(0);
        }

        return topo;
    }

    // Equivalente a heapq.heappushpop: insere e remove o menor, numa só operação
    inserirERemover(valor: T): T {
        if (this.itens.length > 0 && this.comparar(this.itens[0], valor) < 0) {
            const topo = this.itens[0];
            this.itens[0] = valor;
            this.descer(0);
            return topo;
        }
        return valor;
    }

    private subir(indice: number): void {
        while (indice > 0) {
            const pai = Math.floor((indice - 1) / 2);
            if (this.comparar(this.itens[indice], this.itens[pai]) >= 0) {
                break;
            }
            this.trocar(indice, pai);
            indice = pai;
        }
    }

    private descer(indice: number): void {
        const n = this.itens.length;

        while (true) {
            const esquerda = 2 * indice + 1;
            const direita = 2 * indice + 2;
            let menor = indice;

            if (esquerda < n && this.comparar(this.itens[esquerda], this.itens[menor]) < 0) {
                menor = esquerda;
            }
            if (direita < n && this.comparar(this.itens[direita], this.itens[menor]) < 0) {
                menor = direita;
            }
            if (menor === indice) {
                break;
            }

            this.trocar(indice, menor);
            indice = menor;
        }
    }

    private trocar(i: number, j: number): void {
        const temporario = this.itens[i];
        this.itens[i] = this.itens[j];
        this.itens[j] = temporario;
    }
}
