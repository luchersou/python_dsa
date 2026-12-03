// ---------------------------------------------------------------------------
// 297. Serialize and Deserialize Binary Tree
// https://leetcode.com/problems/serialize-and-deserialize-binary-tree/
//
// Versão em TypeScript de serialize_and_deserialize_binary_tree.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: no lugar de iter()/next() sobre os valores,
// usamos um índice capturado pela closure que avança a cada valor consumido;
// int(valor) vira Number(valor).
//
// Tempo: serializar O(n); desserializar O(n)   (n = número de nós)
// Espaço: O(n)   (string/lista de valores + pilha de recursão O(h))
// ---------------------------------------------------------------------------

// Nó de uma árvore binária.
export class No {
    valor: number;
    esquerda: No | null;
    direita: No | null;

    constructor(valor: number = 0, esquerda: No | null = null, direita: No | null = null) {
        this.valor = valor;
        this.esquerda = esquerda;
        this.direita = direita;
    }
}

export class Codificador {
    serializar(raiz: No | null): string {
        const valores: string[] = [];

        // Pré-ordem (raiz, esquerda, direita), marcando filhos vazios com "N"
        function percorrer(no: No | null): void {
            if (no === null) {
                valores.push("N");
                return;
            }

            valores.push(String(no.valor));
            percorrer(no.esquerda);
            percorrer(no.direita);
        }

        percorrer(raiz);
        return valores.join(",");
    }

    desserializar(dados: string): No | null {
        const valores = dados.split(",");
        let indice = 0;

        // Consome os valores na mesma ordem em que foram gerados
        function construir(): No | null {
            const valor = valores[indice];
            indice += 1;

            if (valor === "N") {
                return null;
            }

            const no = new No(Number(valor));
            no.esquerda = construir();
            no.direita = construir();
            return no;
        }

        return construir();
    }
}
