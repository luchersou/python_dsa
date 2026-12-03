// ---------------------------------------------------------------------------
// 146. LRU Cache
// https://leetcode.com/problems/lru-cache/
//
// Versão em TypeScript de lru_cache.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário vira Map<number, NoDuplo>; os
// métodos auxiliares _remover_no/_inserir_no_inicio viram métodos 'private'
// (removerNo/inserirNoInicio). As sentinelas usam chave/valor 0 no lugar de
// None, e os ponteiros dos nós sentinela são acessados com '!' porque a lista
// sempre tem cabeça e cauda.
//
// Tempo: O(1) por get/put
// Espaço: O(capacidade)
// ---------------------------------------------------------------------------

// Nó de uma lista duplamente encadeada: aponta pra frente e pra trás.
export class NoDuplo {
    chave: number;
    valor: number;
    anterior: NoDuplo | null;
    proximo: NoDuplo | null;

    constructor(chave: number = 0, valor: number = 0) {
        this.chave = chave;
        this.valor = valor;
        this.anterior = null;
        this.proximo = null;
    }
}

export class LRUCache {
    private readonly capacidade: number;
    private readonly chaveParaNo: Map<number, NoDuplo>; // chave -> nó correspondente
    private readonly cabeca: NoDuplo;
    private readonly cauda: NoDuplo;

    constructor(capacidade: number) {
        this.capacidade = capacidade;
        this.chaveParaNo = new Map<number, NoDuplo>();

        // nós fictícios (sentinelas) marcam início e fim da lista,
        // assim nunca precisamos tratar "lista vazia" como caso especial
        this.cabeca = new NoDuplo();
        this.cauda = new NoDuplo();
        this.cabeca.proximo = this.cauda;
        this.cauda.anterior = this.cabeca;
    }

    // Remove um nó de onde ele estiver na lista.
    private removerNo(no: NoDuplo): void {
        no.anterior!.proximo = no.proximo;
        no.proximo!.anterior = no.anterior;
    }

    // Insere um nó logo depois da cabeça (posição de 'mais recente').
    private inserirNoInicio(no: NoDuplo): void {
        no.proximo = this.cabeca.proximo;
        no.anterior = this.cabeca;
        this.cabeca.proximo!.anterior = no;
        this.cabeca.proximo = no;
    }

    get(chave: number): number {
        const no = this.chaveParaNo.get(chave);
        if (no === undefined) {
            return -1;
        }

        this.removerNo(no);
        this.inserirNoInicio(no); // marca como recém-usado
        return no.valor;
    }

    put(chave: number, valor: number): void {
        const existente = this.chaveParaNo.get(chave);
        if (existente !== undefined) {
            // chave já existe: atualiza o valor e marca como recém-usada
            existente.valor = valor;
            this.removerNo(existente);
            this.inserirNoInicio(existente);
            return;
        }

        if (this.chaveParaNo.size >= this.capacidade) {
            // cache cheio: remove o nó menos recentemente usado (perto da cauda)
            const noMenosUsado = this.cauda.anterior!;
            this.removerNo(noMenosUsado);
            this.chaveParaNo.delete(noMenosUsado.chave);
        }

        const novoNo = new NoDuplo(chave, valor);
        this.chaveParaNo.set(chave, novoNo);
        this.inserirNoInicio(novoNo);
    }
}
