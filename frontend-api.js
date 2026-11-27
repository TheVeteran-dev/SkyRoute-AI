const BASE = 'http://127.0.0.1:5000/api';

async function api(endpoint, body) {
  const options = body === undefined ? {} : {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body)
  };
  const res = await fetch(BASE + endpoint, options);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export const getMap = (mode = 'random') =>
  api('/map?size=20&mode=' + mode);
export const findRoute = (grid, start, goal, algorithm) =>
  api('/route', {grid, start, goal, algorithm});
export const compareRoutes = (grid, start, goal) =>
  api('/compare', {grid, start, goal});

// Call with a React state setter; cancel on reset/unmount.
export function animateDrone(result, setDrone, onEnd) {
  let i = 0;
  const timer = setInterval(() => {
    if (i >= result.animation.length) {
      clearInterval(timer);
      onEnd?.(result.status);
      return;
    }
    setDrone(result.animation[i++]);
  }, result.step_ms);
  return () => clearInterval(timer);
}
