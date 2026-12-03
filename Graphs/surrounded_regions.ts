// ---------------------------------------------------------------------------
// 130. Surrounded Regions
// https://leetcode.com/problems/surrounded-regions/
//
// Versão em TypeScript de surrounded_regions.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(m * n)
// Espaço: O(m * n)   (pilha de recursão no pior caso)
// ---------------------------------------------------------------------------
export class Solucao {
    solve(board: string[][]): void {
        const linhas = board.length;
        const colunas = board[0].length;

        const marcarComoSegura = (linha: number, coluna: number): void => {
            const foraDoGrid =
                linha < 0 || linha >= linhas ||
                coluna < 0 || coluna >= colunas;
            if (foraDoGrid || board[linha][coluna] !== "O") {
                return;
            }

            // Marca temporariamente: esse "O" está ligado à borda
            board[linha][coluna] = "S";

            marcarComoSegura(linha + 1, coluna);
            marcarComoSegura(linha - 1, coluna);
            marcarComoSegura(linha, coluna + 1);
            marcarComoSegura(linha, coluna - 1);
        };

        // 1) Marca todos os "O" conectados às bordas como seguros
        for (let linha = 0; linha < linhas; linha++) {
            marcarComoSegura(linha, 0);
            marcarComoSegura(linha, colunas - 1);
        }
        for (let coluna = 0; coluna < colunas; coluna++) {
            marcarComoSegura(0, coluna);
            marcarComoSegura(linhas - 1, coluna);
        }

        // 2) Converte o que sobrou e restaura os seguros
        for (let linha = 0; linha < linhas; linha++) {
            for (let coluna = 0; coluna < colunas; coluna++) {
                if (board[linha][coluna] === "O") {
                    // "O" que não toca a borda: está cercado
                    board[linha][coluna] = "X";
                } else if (board[linha][coluna] === "S") {
                    // Era seguro: volta ao original
                    board[linha][coluna] = "O";
                }
            }
        }
    }
}
