// ---------------------------------------------------------------------------
// 417. Pacific Atlantic Water Flow
// https://leetcode.com/problems/pacific-atlantic-water-flow/
//
// Versão em TypeScript de pacific_atlantic_water_flow.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: tuplas não servem de chave em Set, então
// os conjuntos usam a chave string "linha,coluna"; a interseção (&) é feita
// percorrendo um conjunto e consultando o outro, e cada chave é convertida de
// volta para [linha, coluna].
//
// Tempo: O(m * n)
// Espaço: O(m * n)   (conjuntos + pilha de recursão)
// ---------------------------------------------------------------------------
export class Solucao {
    pacificAtlantic(heights: number[][]): number[][] {
        const linhas = heights.length;
        const colunas = heights[0].length;

        const alcancaPacifico = new Set<string>();
        const alcancaAtlantico = new Set<string>();

        const explorar = (linha: number, coluna: number, celulasAlcancadas: Set<string>): void => {
            celulasAlcancadas.add(`${linha},${coluna}`);
            const alturaAtual = heights[linha][coluna];

            const vizinhos: [number, number][] = [
                [linha + 1, coluna],
                [linha - 1, coluna],
                [linha, coluna + 1],
                [linha, coluna - 1],
            ];

            for (const [vizinhoLinha, vizinhoColuna] of vizinhos) {
                const dentroDoGrid =
                    0 <= vizinhoLinha && vizinhoLinha < linhas &&
                    0 <= vizinhoColuna && vizinhoColuna < colunas;
                if (!dentroDoGrid) {
                    continue;
                }

                if (celulasAlcancadas.has(`${vizinhoLinha},${vizinhoColuna}`)) {
                    continue;
                }

                // Andando "de trás para frente": só sobe ou mantém a altura
                const alturaDoVizinho = heights[vizinhoLinha][vizinhoColuna];
                if (alturaDoVizinho >= alturaAtual) {
                    explorar(vizinhoLinha, vizinhoColuna, celulasAlcancadas);
                }
            }
        };

        // Bordas do Pacífico: linha de cima e coluna da esquerda
        for (let coluna = 0; coluna < colunas; coluna++) {
            explorar(0, coluna, alcancaPacifico);
        }
        for (let linha = 0; linha < linhas; linha++) {
            explorar(linha, 0, alcancaPacifico);
        }

        // Bordas do Atlântico: linha de baixo e coluna da direita
        for (let coluna = 0; coluna < colunas; coluna++) {
            explorar(linhas - 1, coluna, alcancaAtlantico);
        }
        for (let linha = 0; linha < linhas; linha++) {
            explorar(linha, colunas - 1, alcancaAtlantico);
        }

        // A resposta são as células que alcançam os dois oceanos
        const celulasNosDoisOceanos: number[][] = [];
        for (const celula of alcancaPacifico) {
            if (alcancaAtlantico.has(celula)) {
                celulasNosDoisOceanos.push(celula.split(",").map(Number));
            }
        }
        return celulasNosDoisOceanos;
    }
}
