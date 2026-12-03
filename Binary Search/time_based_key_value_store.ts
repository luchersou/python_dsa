// ---------------------------------------------------------------------------
// 981. Time Based Key-Value Store
// https://leetcode.com/problems/time-based-key-value-store/
//
// Versão em TypeScript de time_based_key_value_store.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: não há bisect, então bisectRight é escrito
// explicitamente (busca binária que retorna o primeiro índice com valor >
// alvo); defaultdict(list) vira Map com get-or-default explícito.
//
// Tempo: TimeMap: O(1) por set; O(n) por get   (n = entradas da chave; a
//        lista de timestamps é reconstruída a cada get)
//        TimeMapOtimizado: O(1) por set; O(log n) por get
// Espaço: O(N)   (N = total de chamadas a set)
// ---------------------------------------------------------------------------

// Equivalente a bisect.bisect_right: índice onde 'alvo' entraria mantendo a
// ordem, à direita de quaisquer elementos iguais
function bisectRight(lista: number[], alvo: number): number {
    let esquerda = 0;
    let direita = lista.length;

    while (esquerda < direita) {
        const meio = Math.floor((esquerda + direita) / 2);

        if (lista[meio] <= alvo) {
            esquerda = meio + 1;
        } else {
            direita = meio;
        }
    }

    return esquerda;
}

export class TimeMap {
    private armazenamento: Map<string, [number, string][]>;

    constructor() {
        // Para cada chave, guarda uma lista de (timestamp, valor)
        // em ordem crescente de timestamp
        this.armazenamento = new Map();
    }

    set(key: string, value: string, timestamp: number): void {
        let entradas = this.armazenamento.get(key);
        if (entradas === undefined) {
            entradas = [];
            this.armazenamento.set(key, entradas);
        }
        entradas.push([timestamp, value]);
    }

    get(key: string, timestamp: number): string {
        const entradas = this.armazenamento.get(key) ?? [];

        if (entradas.length === 0) {
            return "";
        }

        // Queremos a última entrada cujo timestamp seja <= timestamp buscado.
        // bisectRight acha onde 'timestamp' entraria na lista de timestamps,
        // então tudo antes desse ponto tem timestamp <= o buscado.
        const timestamps = entradas.map(([t]) => t);
        const indice = bisectRight(timestamps, timestamp);

        if (indice === 0) {
            return ""; // nenhuma entrada com timestamp <= o buscado
        }

        return entradas[indice - 1][1];
    }
}

export class TimeMapOtimizado {
    private timestamps: Map<string, number[]>;
    private valores: Map<string, string[]>;

    constructor() {
        // Para cada chave, duas listas paralelas em ordem crescente de
        // timestamp: timestamps[i] corresponde a valores[i]
        this.timestamps = new Map();
        this.valores = new Map();
    }

    set(key: string, value: string, timestamp: number): void {
        let timestampsDaChave = this.timestamps.get(key);
        let valoresDaChave = this.valores.get(key);
        if (timestampsDaChave === undefined || valoresDaChave === undefined) {
            timestampsDaChave = [];
            valoresDaChave = [];
            this.timestamps.set(key, timestampsDaChave);
            this.valores.set(key, valoresDaChave);
        }
        timestampsDaChave.push(timestamp);
        valoresDaChave.push(value);
    }

    get(key: string, timestamp: number): string {
        const timestampsDaChave = this.timestamps.get(key);
        const valoresDaChave = this.valores.get(key);
        if (timestampsDaChave === undefined || valoresDaChave === undefined) {
            return "";
        }

        // A lista de timestamps já existe, então a busca binária é direta
        const indice = bisectRight(timestampsDaChave, timestamp);

        if (indice === 0) {
            return ""; // nenhuma entrada com timestamp <= o buscado
        }

        return valoresDaChave[indice - 1];
    }
}
