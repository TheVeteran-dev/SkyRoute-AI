# SkyRoute AI backend
Run on Windows PowerShell from this directory:

    python -m pip install -r requirements.txt
    python app.py

API base: http://127.0.0.1:5000/api
Run tests: python -m unittest -v

Grid: 0 empty, 1 building/obstacle, 2 no-fly zone, 3 high-cost airspace.
Coordinates are zero-based [row, column]. Four-direction movement only.
GET /health; GET /map?size=20&mode=random&seed=42 (mode=empty resets).
POST /route with grid, start, goal, algorithm (astar, ucs, hill, bfs, dfs).
POST /compare with grid, start, goal. All algorithms use the same input.
Frontend owns grid editing and animation; backend returns ordered animation cells.
