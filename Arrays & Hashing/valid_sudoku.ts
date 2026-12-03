// ---------------------------------------------------------------------------
// 36. Valid Sudoku
// https://leetcode.com/problems/valid-sudoku/
//
// Versão em TypeScript de valid_sudoku.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Map de Sets no lugar do defaultdict(set),
// com a função auxiliar obterConjunto criando o Set na primeira vez; a chave
// do quadrante é a string "r,c" em vez da tupla (linha//3, coluna//3), e o //
// vira Math.floor.
//
// Tempo: O(1)   (tabuleiro fixo de 81 células; O(n^2) para um n x n)
// Espaço: O(1)   (no máximo 81 valores guardados)
// ---------------------------------------------------------------------------

function obterConjunto<K>(mapa: Map<K, Set<string>>, chave: K): Set<string> {
    let conjunto = mapa.get(chave);
    if (conjunto === undefined) {
        conjunto = new Set<string>();
        mapa.set(chave, conjunto);
    }
    return conjunto;
}

export function isValidSudoku(board: string[][]): boolean {
    const linhas = new Map<number, Set<string>>();
    const colunas = new Map<number, Set<string>>();
    const quadrantes = new Map<string, Set<string>>(); // chave: "linha//3,coluna//3"

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const valor = board[r][c];

            if (valor === ".") {
                continue;
            }

            const quadranteId = `${Math.floor(r / 3)},${Math.floor(c / 3)}`;

            const linha = obterConjunto(linhas, r);
            const coluna = obterConjunto(colunas, c);
            const quadrante = obterConjunto(quadrantes, quadranteId);

            // Se o valor já apareceu na linha, coluna ou quadrante, é inválido
            if (linha.has(valor) ||
                coluna.has(valor) ||
                quadrante.has(valor)) {
                return false;
            }

            linha.add(valor);
            coluna.add(valor);
            quadrante.add(valor);
        }
    }

    return true;
}
