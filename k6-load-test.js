import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 1000, // usuarios virtuales simultáneos
  duration: '5s', // duración total de la prueba
};

export default function () {
  const res = http.get('http://localhost:9966/petclinic/api/owners?lastName=Franklin');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 5s': (r) => r.timings.duration < 5000,
  });
  sleep(1);
}
