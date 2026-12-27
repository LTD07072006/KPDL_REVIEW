"""Utilities for the final blind batches."""
from math import dist


class db:
    """Indices distinguish records at identical coordinates."""
    def __init__(self, points, eps, minimum):
        xs = [(x,) if isinstance(x,int) else x for x in points]
        self.adj = [{j for j,y in enumerate(xs) if dist(x,y)<=eps} for x in xs]
        self.core = {i for i,n in enumerate(self.adj) if len(n)>=minimum}
        pending = self.core.copy()
        self.clusters = []
        seen = set()
        while pending:
            todo = {min(pending)}
            component = set()
            while todo:
                u = todo.pop()
                pending.remove(u)
                component.update(self.adj[u])
                todo.update(self.adj[u]&pending)
            self.clusters.append(component-seen)
            seen.update(component)
        self.border = seen-self.core
        self.noise = set(range(len(xs)))-seen


def plane(e):
    return db([(0,0),(1,0),(2,0),(2,1),(4,1)],e,3)


def rnn(w):
    h = 2
    for x in [1,-2,3]:
        h = max(0,w*h+x)
    return h


def swap(xs,i,j):
    ys = xs.copy()
    ys[i],ys[j] = ys[j],ys[i]
    return ys
