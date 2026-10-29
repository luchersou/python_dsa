# ---------------------------------------------------------------------------
# 71. Simplify Path
# https://leetcode.com/problems/simplify-path/
#
# Problema: dado um caminho absoluto no estilo Unix, convertê-lo para o
# caminho canônico simplificado (tratando '.', '..' e barras repetidas).
#
# Exemplo:
#   Entrada: path = "/home/"
#   Saída: "/home"
#   Explicação: a barra final deve ser removida.
#
# Abordagem: divide o caminho por '/' e usa uma pilha de diretórios: ignora
# '' e '.', desempilha em '..' e empilha nomes válidos; depois junta com '/'.
#
# Tempo: O(n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

def simplify_path(path):
    pilha = []
    partes = path.split('/')

    for parte in partes:
        if parte == '' or parte == '.':
            # Ignora: string vazia (de barras duplicadas) ou diretório atual
            continue
        elif parte == '..':
            # Sobe um nível, se houver algum diretório na pilha
            if pilha:
                pilha.pop()
        else:
            # Nome de diretório válido: entra na pilha
            pilha.append(parte)

    return '/' + '/'.join(pilha)
