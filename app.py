from flask import Flask, request, jsonify
from flask_cors import CORS
from random import Random
from algorithms import solve, ALGORITHMS

app = Flask(__name__)
CORS(app, origins=['http://localhost:5173',
                   'http://127.0.0.1:5173'])
app.config['MAX_CONTENT_LENGTH'] = 1024 * 1024

def validate(data):
    if not isinstance(data, dict):
        raise ValueError('Expected a JSON object')
    grid = data.get('grid')
    if not isinstance(grid, list) or not 1 <= len(grid) <= 60:
        raise ValueError('Grid must have 1 to 60 rows')
    if not isinstance(grid[0], list) or not 1 <= len(grid[0]) <= 60:
        raise ValueError('Grid must have 1 to 60 columns')
    for row in grid:
        if not isinstance(row, list) or len(row) != len(grid[0]):
            raise ValueError('Grid must be rectangular')
        if any(type(v) is not int or v not in (0,1,2,3)
               for v in row):
            raise ValueError('Cell values must be 0, 1, 2 or 3')
    def point(name):
        p = data.get(name)
        if not isinstance(p, list) or len(p) != 2 or any(
                type(v) is not int for v in p):
            raise ValueError(name + ' must be [row, column]')
        r, c = p
        if not (0 <= r < len(grid) and 0 <= c < len(grid[0])):
            raise ValueError(name + ' is outside the grid')
        if grid[r][c] in (1, 2):
            raise ValueError(name + ' is blocked')
        return tuple(p)
    return grid, point('start'), point('goal')

@app.errorhandler(ValueError)
def bad_request(error):
    return jsonify(error=str(error)), 400

@app.get('/api/health')
def health():
    return jsonify(status='ok', algorithms=ALGORITHMS)

@app.get('/api/map')
def make_map():
    size = request.args.get('size', 20, type=int)
    mode = request.args.get('mode', 'random')
    if not 5 <= size <= 60 or mode not in ('random', 'empty'):
        raise ValueError('Use size 5-60 and random or empty mode')
    rng = Random(request.args.get('seed'))
    grid = [[0]*size for _ in range(size)]
    start, goal = (0, 0), (size-1, size-1)
    if mode == 'random':
        for r in range(size):
            for c in range(size):
                grid[r][c] = rng.choices([0,1,2,3],
                                       [72,15,6,7])[0]
        # Guarantee one open route along the top and right.
        for i in range(size):
            grid[0][i] = grid[i][-1] = 0
    return jsonify(grid=grid, start=start, goal=goal)

@app.post('/api/route')
def route():
    data = request.get_json(silent=True)
    grid, start, goal = validate(data)
    algorithm = data.get('algorithm', 'astar')
    if algorithm not in ALGORITHMS:
        raise ValueError('Unknown algorithm')
    return jsonify(solve(grid, start, goal, algorithm))

@app.post('/api/compare')
def compare():
    grid, start, goal = validate(request.get_json(silent=True))
    return jsonify(results=[solve(grid, start, goal, a)
                            for a in ALGORITHMS])

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000)
