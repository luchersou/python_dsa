# ---------------------------------------------------------------------------
# 981. Time Based Key-Value Store
# https://leetcode.com/problems/time-based-key-value-store/
#
# Problema: Projetar uma estrutura chave-valor que guarda vários valores para
# a mesma chave em timestamps diferentes. get(key, timestamp) retorna o valor
# com o maior timestamp_prev <= timestamp, ou "" se não houver. Os timestamps
# de set são estritamente crescentes.
#
# Exemplo:
#   Entrada: ["TimeMap", "set", "get", "get", "set", "get", "get"]
#            [[], ["foo", "bar", 1], ["foo", 1], ["foo", 3],
#             ["foo", "bar2", 4], ["foo", 4], ["foo", 5]]
#   Saída: [null, null, "bar", "bar", null, "bar2", "bar2"]
#
# Abordagem: Para cada chave guarda uma lista de (timestamp, valor), que já
# fica ordenada pois os timestamps chegam crescentes. No get, monta a lista
# de timestamps e usa bisect_right para achar a última entrada <= timestamp.
#
# Versão otimizada (TimeMapOtimizado): guarda timestamps e valores em listas
# separadas, assim o get faz a busca binária direto, sem reconstruir nada.
#
# Tempo: TimeMap: O(1) por set; O(n) por get   (n = entradas da chave; a
#        lista de timestamps é reconstruída a cada get)
#        TimeMapOtimizado: O(1) por set; O(log n) por get
# Espaço: O(N)   (N = total de chamadas a set)
# ---------------------------------------------------------------------------
from collections import defaultdict
from bisect import bisect_right


class TimeMap:
    def __init__(self):
        # Para cada chave, guarda uma lista de (timestamp, valor)
        # em ordem crescente de timestamp
        self.armazenamento = defaultdict(list)

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.armazenamento[key].append((timestamp, value))

    def get(self, key: str, timestamp: int) -> str:
        entradas = self.armazenamento[key]

        if not entradas:
            return ""

        # Queremos a última entrada cujo timestamp seja <= timestamp buscado.
        # bisect_right acha onde 'timestamp' entraria na lista de timestamps,
        # então tudo antes desse ponto tem timestamp <= o buscado.
        timestamps = [t for t, _ in entradas]
        indice = bisect_right(timestamps, timestamp)

        if indice == 0:
            return ""  # nenhuma entrada com timestamp <= o buscado

        return entradas[indice - 1][1]


class TimeMapOtimizado:
    def __init__(self):
        # Para cada chave, duas listas paralelas em ordem crescente de
        # timestamp: timestamps[i] corresponde a valores[i]
        self.timestamps = {}
        self.valores = {}

    def set(self, key: str, value: str, timestamp: int) -> None:
        if key not in self.timestamps:
            self.timestamps[key] = []
            self.valores[key] = []
        self.timestamps[key].append(timestamp)
        self.valores[key].append(value)

    def get(self, key: str, timestamp: int) -> str:
        if key not in self.timestamps:
            return ""

        # A lista de timestamps já existe, então a busca binária é direta
        indice = bisect_right(self.timestamps[key], timestamp)

        if indice == 0:
            return ""  # nenhuma entrada com timestamp <= o buscado

        return self.valores[key][indice - 1]
