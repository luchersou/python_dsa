// ---------------------------------------------------------------------------
// 2. Add Two Numbers
// https://leetcode.com/problems/add-two-numbers/
//
// Versão em TypeScript de add_two_numbers.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a divisão inteira 'soma // 10' vira
// Math.floor(soma / 10); o nó fictício usa o valor padrão 0 no lugar de None.
//
// Tempo: O(max(m, n))   (m, n = tamanhos das listas)
// Espaço: O(max(m, n)) para a lista resultado (O(1) extra)
// ---------------------------------------------------------------------------

export class No {
    valor: number;
    proximo: No | null;

    constructor(valor: number = 0, proximo: No | null = null) {
        this.valor = valor;
        this.proximo = proximo;
    }
}

export function somarDoisNumeros(lista1: No | null, lista2: No | null): No | null {
    const noFicticio = new No();
    let atualResultado = noFicticio;
    let vaiUm = 0;

    while (lista1 !== null || lista2 !== null || vaiUm !== 0) {
        const valor1 = lista1 !== null ? lista1.valor : 0;
        const valor2 = lista2 !== null ? lista2.valor : 0;

        const soma = valor1 + valor2 + vaiUm;
        vaiUm = Math.floor(soma / 10);
        const digito = soma % 10;

        const novoNo = new No(digito);
        atualResultado.proximo = novoNo;
        atualResultado = novoNo;

        if (lista1 !== null) {
            lista1 = lista1.proximo;
        }
        if (lista2 !== null) {
            lista2 = lista2.proximo;
        }
    }

    return noFicticio.proximo;
}
