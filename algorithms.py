from heapq import heappush, heappop
from collections import deque
from time import perf_counter

ALGORITHMS = ('astar', 'ucs', 'hill', 'bfs', 'dfs')

def heuristic(a, b):
    return abs(a[0]-b[0]) + abs(a[1]-b[1])

def neighbors(grid, p):
    r, c = p
    for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
        x, y = r+dr, c+dc
        if 0 <= x < len(grid) and 0 <= y < len(grid[0]):
            if grid[x][y] not in (1, 2):
                yield (x, y)

def cost(grid, p):
    return 3 if grid[p[0]][p[1]] == 3 else 1

def reconstruct(parent, end):
    path = [end]
    while parent[path[-1]] is not None:
        path.append(parent[path[-1]])
    return path[::-1]

def weighted(grid, start, goal, astar):
    h = lambda p: heuristic(p, goal) if astar else 0
    heap = [(h(start), 0, start)]
    best = {start: 0}
    parent = {start: None}
    visited = []
    while heap:
        _, g, p = heappop(heap)
        if g != best[p]:
            continue
        visited.append(p)
        if p == goal:
            return reconstruct(parent, p), visited
        for n in neighbors(grid, p):
            new = g + cost(grid, n)
            if new < best.get(n, float('inf')):
                best[n] = new
                parent[n] = p
                heappush(heap, (new+h(n), new, n))
    return [], visited

def unweighted(grid, start, goal, dfs):
    q = deque([start])
    parent = {start: None}
    visited = []
    while q:
        p = q.pop() if dfs else q.popleft()
        visited.append(p)
        if p == goal:
            return reconstruct(parent, p), visited
        for n in neighbors(grid, p):
            if n not in parent:
                parent[n] = p
                q.append(n)
    return [], visited

def hill(grid, start, goal):
    p = start
    trace = [p]
    while p != goal:
        options = list(neighbors(grid, p))
        if not options:
            return [], trace
        n = min(options, key=lambda x: heuristic(x, goal))
        if heuristic(n, goal) >= heuristic(p, goal):
            return [], trace
        p = n
        trace.append(p)
    return trace, trace

def solve(grid, start, goal, algorithm):
    begin = perf_counter()
    if algorithm in ('astar', 'ucs'):
        path, visited = weighted(grid, start, goal,
                                 algorithm == 'astar')
    elif algorithm in ('bfs', 'dfs'):
        path, visited = unweighted(grid, start, goal,
                                   algorithm == 'dfs')
    elif algorithm == 'hill':
        path, visited = hill(grid, start, goal)
    else:
        raise ValueError('Unknown algorithm')
    elapsed = (perf_counter()-begin)*1000
    return {
        'algorithm': algorithm,
        'status': 'success' if path else (
            'stuck' if algorithm == 'hill' else 'no_path'),
        'path': path, 'visited': visited,
        'path_length': len(path)-1 if path else None,
        'total_cost': sum(cost(grid, p) for p in path[1:])
                      if path else None,
        'explored_nodes': len(visited),
        'execution_ms': round(elapsed, 4),
        'animation': path if path else (
            visited if algorithm == 'hill' else []),
        'step_ms': 120
    }
