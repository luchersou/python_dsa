// ---------------------------------------------------------------------------
// 287. Find the Duplicate Number
// https://leetcode.com/problems/find-the-duplicate-number/
//
// Versão em TypeScript de find_the_duplicate_number.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: set() vira Set<number>. Na versão simples,
// o Python retorna None implicitamente se não houver repetido; aqui o retorno
// é explícito (null), com tipo number | null.
//
// Tempo: O(n)
// Espaço: O(1) (Floyd); O(n) na versão com conjunto
// ---------------------------------------------------------------------------

export function encontrarNumeroDuplicado(numeros: number[]): number {
    let lento = numeros[0];
    let rapido = numeros[0];

    // FASE 1: encontrar um ponto de encontro dentro do ciclo
    while (true) {
        lento = numeros[lento];
        rapido = numeros[numeros[rapido]];
        if (lento === rapido) {
            break;
        }
    }

    // FASE 2: encontrar o INÍCIO do ciclo (que é o número duplicado)
    // propriedade do algoritmo de Floyd: andando um ponteiro do
    // início e outro do ponto de encontro, na mesma velocidade,
    // eles se encontram exatamente no início do ciclo
    lento = numeros[0];
    while (lento !== rapido) {
        lento = numeros[lento];
        rapido = numeros[rapido];
    }

    return lento;
}

// Versão mais simples de entender, com espaço extra O(n).
export function encontrarNumeroDuplicadoSimples(numeros: number[]): number | null {
    const numerosVistos = new Set<number>();
    for (const numero of numeros) {
        if (numerosVistos.has(numero)) {
            return numero;
        }
        numerosVistos.add(numero);
    }
    return null;
}
