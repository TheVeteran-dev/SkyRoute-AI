import unittest
from app import app

class BackendTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()
        self.data = {'grid': [[0,3,3,0],[0,0,0,0]],
                     'start': [0,0], 'goal': [0,3]}

    def test_weighted(self):
        res = self.client.post('/api/compare', json=self.data)
        self.assertEqual(res.status_code, 200)
        out = {r['algorithm']: r for r in res.json['results']}
        self.assertEqual(out['astar']['total_cost'], 5)
        self.assertEqual(out['ucs']['total_cost'], 5)
        self.assertEqual(out['bfs']['path_length'], 3)
        self.assertEqual(out['bfs']['total_cost'], 7)

    def test_blocked(self):
        data = {'grid': [[0,1,0],[0,2,0]],
                'start': [0,0], 'goal': [0,2]}
        res = self.client.post('/api/route', json=data)
        self.assertEqual(res.json['status'], 'no_path')

    def test_hill_stuck(self):
        data = {'grid': [[0,1,0],[0,0,0]],
                'start': [0,0], 'goal': [0,2],
                'algorithm': 'hill'}
        res = self.client.post('/api/route', json=data)
        self.assertEqual(res.json['status'], 'stuck')

    def test_invalid(self):
        res = self.client.post('/api/route', json={})
        self.assertEqual(res.status_code, 400)

    def test_map(self):
        res = self.client.get('/api/map?seed=42')
        route = self.client.post('/api/route', json=res.json)
        self.assertEqual(route.json['status'], 'success')

    def test_same_point(self):
        data = {'grid': [[0]], 'start': [0,0], 'goal': [0,0]}
        res = self.client.post('/api/compare', json=data)
        for result in res.json['results']:
            self.assertEqual(result['path_length'], 0)

if __name__ == '__main__':
    unittest.main()
