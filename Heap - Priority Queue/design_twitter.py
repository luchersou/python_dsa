# ---------------------------------------------------------------------------
# 355. Design Twitter
# https://leetcode.com/problems/design-twitter/
#
# Problema: projetar um Twitter simplificado: postar tweets, seguir e deixar
# de seguir usuários e obter o feed com os 10 tweets mais recentes do
# próprio usuário e de quem ele segue (do mais recente ao mais antigo).
#
# Exemplo:
#   Entrada: ["Twitter", "postTweet", "getNewsFeed", "follow", "postTweet",
#             "getNewsFeed", "unfollow", "getNewsFeed"]
#            [[], [1, 5], [1], [1, 2], [2, 6], [1], [1, 2], [1]]
#   Saída: [null, null, [5], null, null, [6, 5], null, [5]]
#
# Abordagem: cada usuário guarda seus tweets como (tempo, id), com tempo
# decrescente. No feed, colocamos o último tweet de cada usuário relevante
# num min-heap e fazemos um merge de k listas, parando em 10 tweets.
#
# Tempo: O(1) por postar/seguir/deixar_de_seguir;
#        O(f log f) por obter_feed   (f = quantidade de usuários seguidos)
# Espaço: O(t + s)   (t = total de tweets, s = total de relações de seguir)
# ---------------------------------------------------------------------------

import heapq
from collections import defaultdict


class Twitter:
    def __init__(self):
        self.contador_de_tempo = 0  # serve como "relógio": quanto maior, mais recente
        self.tweets_por_usuario = defaultdict(list)  # usuario -> lista de (tempo, id_do_tweet)
        self.seguidos_por_usuario = defaultdict(set)  # usuario -> conjunto de usuarios que ele segue

    def postar_tweet(self, id_usuario: int, id_tweet: int) -> None:
        self.tweets_por_usuario[id_usuario].append((self.contador_de_tempo, id_tweet))
        self.contador_de_tempo -= 1  # decrescente: valores menores = mais recentes, facilita o heap depois

    def obter_feed_de_noticias(self, id_usuario: int) -> list[int]:
        heap_candidatos = []

        usuarios_relevantes = self.seguidos_por_usuario[id_usuario] | {id_usuario}

        for usuario in usuarios_relevantes:
            tweets_do_usuario = self.tweets_por_usuario[usuario]
            if tweets_do_usuario:
                indice_do_ultimo_tweet = len(tweets_do_usuario) - 1
                tempo, id_tweet = tweets_do_usuario[indice_do_ultimo_tweet]
                heapq.heappush(heap_candidatos, (tempo, id_tweet, usuario, indice_do_ultimo_tweet))

        os_dez_mais_recentes = []

        while heap_candidatos and len(os_dez_mais_recentes) < 10:
            tempo, id_tweet, usuario, indice_do_tweet = heapq.heappop(heap_candidatos)
            os_dez_mais_recentes.append(id_tweet)

            proximo_indice = indice_do_tweet - 1
            if proximo_indice >= 0:
                tweets_do_usuario = self.tweets_por_usuario[usuario]
                proximo_tempo, proximo_id_tweet = tweets_do_usuario[proximo_indice]
                heapq.heappush(heap_candidatos, (proximo_tempo, proximo_id_tweet, usuario, proximo_indice))

        return os_dez_mais_recentes

    def seguir(self, id_seguidor: int, id_seguido: int) -> None:
        if id_seguidor != id_seguido:
            self.seguidos_por_usuario[id_seguidor].add(id_seguido)

    def deixar_de_seguir(self, id_seguidor: int, id_seguido: int) -> None:
        self.seguidos_por_usuario[id_seguidor].discard(id_seguido)
