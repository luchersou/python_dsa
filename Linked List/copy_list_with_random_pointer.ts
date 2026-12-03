// ---------------------------------------------------------------------------
// 138. Copy List with Random Pointer
// https://leetcode.com/problems/copy-list-with-random-pointer/
//
// Versão em TypeScript de copy_list_with_random_pointer.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário vira Map<No, No> (a chave é a
// identidade do objeto, como no Python). Como o Map não aceita null como
// chave no tipo, o 'dict.get(None) -> None' vira uma checagem explícita.
//
// Tempo: O(n)
// Espaço: copiarListaComPonteiroAleatorio: O(n);
//         copiarListaComPonteiroAleatorioOtimizado: O(1) extra
//         (além dos nós copiados)
// ---------------------------------------------------------------------------

export class NoComPonteiroAleatorio {
    valor: number;
    proximo: NoComPonteiroAleatorio | null;
    aleatorio: NoComPonteiroAleatorio | null;

    constructor(
        valor: number,
        proximo: NoComPonteiroAleatorio | null = null,
        aleatorio: NoComPonteiroAleatorio | null = null,
    ) {
        this.valor = valor;
        this.proximo = proximo;
        this.aleatorio = aleatorio;
    }
}

export function copiarListaComPonteiroAleatorio(
    cabeca: NoComPonteiroAleatorio | null,
): NoComPonteiroAleatorio | null {
    if (cabeca === null) {
        return null;
    }

    const originalParaCopia = new Map<NoComPonteiroAleatorio, NoComPonteiroAleatorio>();

    // Equivalente a original_para_copia.get(no): None vira null
    function copiaDe(no: NoComPonteiroAleatorio | null): NoComPonteiroAleatorio | null {
        return no !== null ? originalParaCopia.get(no) ?? null : null;
    }

    // PASSO 1: cria todos os nós copiados (só com o valor, sem ligações ainda)
    let atual: NoComPonteiroAleatorio | null = cabeca;
    while (atual !== null) {
        originalParaCopia.set(atual, new NoComPonteiroAleatorio(atual.valor));
        atual = atual.proximo;
    }

    // PASSO 2: agora liga proximo e aleatorio de cada cópia
    atual = cabeca;
    while (atual !== null) {
        const copiaAtual = originalParaCopia.get(atual)!;
        copiaAtual.proximo = copiaDe(atual.proximo);
        copiaAtual.aleatorio = copiaDe(atual.aleatorio);
        atual = atual.proximo;
    }

    return originalParaCopia.get(cabeca)!;
}

export function copiarListaComPonteiroAleatorioOtimizado(
    cabeca: NoComPonteiroAleatorio | null,
): NoComPonteiroAleatorio | null {
    if (cabeca === null) {
        return null;
    }

    // PASSO 1: cria cada cópia logo depois do seu original: A -> A' -> B -> B' ...
    let atual: NoComPonteiroAleatorio | null = cabeca;
    while (atual !== null) {
        const copia: NoComPonteiroAleatorio = new NoComPonteiroAleatorio(atual.valor, atual.proximo);
        atual.proximo = copia;
        atual = copia.proximo;
    }

    // PASSO 2: a cópia de qualquer nó X é X.proximo, então
    // o aleatorio da cópia é a cópia do aleatorio original
    atual = cabeca;
    while (atual !== null) {
        const copia: NoComPonteiroAleatorio = atual.proximo!;
        if (atual.aleatorio !== null) {
            copia.aleatorio = atual.aleatorio.proximo;
        }
        atual = copia.proximo;
    }

    // PASSO 3: separa as duas listas, deixando a original como era
    const cabecaDaCopia: NoComPonteiroAleatorio | null = cabeca.proximo;
    atual = cabeca;
    while (atual !== null) {
        const copia: NoComPonteiroAleatorio = atual.proximo!;
        atual.proximo = copia.proximo;
        copia.proximo = copia.proximo !== null ? copia.proximo.proximo : null;
        atual = atual.proximo;
    }

    return cabecaDaCopia;
}
