// ---------------------------------------------------------------------------
// 572. Subtree of Another Tree
// https://leetcode.com/problems/subtree-of-another-tree/
//
// Versão em TypeScript de subtree_of_another_tree.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o marcador de vazio None vira null na
// sequência serializada (tipo (number | null)[]).
//
// Tempo: eSubarvore: O(n * m); eSubarvoreOtimizado: O(n + m)
//        (n = nós de raiz, m = nós de subRaiz)
// Espaço: eSubarvore: O(h); eSubarvoreOtimizado: O(n + m)
//         (h = altura de raiz, pilha de recursão)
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

// Mesma função do 100. Same Tree: compara estrutura e valores.
export function saoIguais(raiz1: No | null, raiz2: No | null): boolean {
    if (raiz1 === null && raiz2 === null) {
        return true;
    }

    if (raiz1 === null || raiz2 === null) {
        return false;
    }

    if (raiz1.valor !== raiz2.valor) {
        return false;
    }

    return (
        saoIguais(raiz1.esquerda, raiz2.esquerda)
        && saoIguais(raiz1.direita, raiz2.direita)
    );
}

export function eSubarvore(raiz: No | null, subRaiz: No | null): boolean {
    if (subRaiz === null) {
        return true;
    }

    if (raiz === null) {
        return false;
    }

    if (saoIguais(raiz, subRaiz)) {
        return true;
    }

    return eSubarvore(raiz.esquerda, subRaiz) || eSubarvore(raiz.direita, subRaiz);
}

// Pré-ordem com null marcando filhos vazios (define a forma exata).
export function serializarPreordem(raiz: No | null): (number | null)[] {
    const sequencia: (number | null)[] = [];

    function percorrer(no: No | null): void {
        if (no === null) {
            sequencia.push(null);
            return;
        }

        sequencia.push(no.valor);
        percorrer(no.esquerda);
        percorrer(no.direita);
    }

    percorrer(raiz);
    return sequencia;
}

export function eSubarvoreOtimizado(raiz: No | null, subRaiz: No | null): boolean {
    const texto = serializarPreordem(raiz);
    const padrao = serializarPreordem(subRaiz);

    // Tabela de prefixo do KMP: maior prefixo próprio de padrao[0..i]
    // que também é sufixo dele.
    const prefixo: number[] = new Array<number>(padrao.length).fill(0);
    let tamanho = 0;
    for (let i = 1; i < padrao.length; i++) {
        while (tamanho > 0 && padrao[i] !== padrao[tamanho]) {
            tamanho = prefixo[tamanho - 1];
        }
        if (padrao[i] === padrao[tamanho]) {
            tamanho += 1;
        }
        prefixo[i] = tamanho;
    }

    // Busca do padrão no texto sem nunca voltar o índice do texto.
    let casados = 0;
    for (const item of texto) {
        while (casados > 0 && item !== padrao[casados]) {
            casados = prefixo[casados - 1];
        }
        if (item === padrao[casados]) {
            casados += 1;
        }
        if (casados === padrao.length) {
            return true;
        }
    }

    return false;
}
