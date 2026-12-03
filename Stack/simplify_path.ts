// ---------------------------------------------------------------------------
// 71. Simplify Path
// https://leetcode.com/problems/simplify-path/
//
// Versão em TypeScript de simplify_path.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(n)
// ---------------------------------------------------------------------------
export function simplifyPath(path: string): string {
    const pilha: string[] = [];
    const partes = path.split("/");

    for (const parte of partes) {
        if (parte === "" || parte === ".") {
            // Ignora: string vazia (de barras duplicadas) ou diretório atual
            continue;
        } else if (parte === "..") {
            // Sobe um nível, se houver algum diretório na pilha
            if (pilha.length > 0) {
                pilha.pop();
            }
        } else {
            // Nome de diretório válido: entra na pilha
            pilha.push(parte);
        }
    }

    return "/" + pilha.join("/");
}
