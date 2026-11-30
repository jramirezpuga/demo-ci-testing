// tests/performance/load-test.js
//
// k6 load test — simulates concurrent users hitting the API
//
// Run locally:
//   k6 run --out json=k6-results.json tests/performance/load-test.js
//
// Environment variables:
//   BASE_URL  — target host (default: http://localhost:3000)

import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

// ─── Custom metrics ────────────────────────────────────────────────────────────
const errorRate = new Rate('error_rate');
const productListDuration = new Trend('product_list_duration');

// ─── Test configuration ────────────────────────────────────────────────────────
export const options = {
  stages: [
    { duration: '10s', target: 10 },   // ramp-up  : 0 → 10 virtual users
    { duration: '20s', target: 10 },   // steady   : hold 10 VUs for 20 s
    { duration: '10s', target: 0 },    // ramp-down: 10 → 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    error_rate: ['rate<0.01'],
    product_list_duration: ['p(95)<300'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

// ─── Scenario ──────────────────────────────────────────────────────────────────
export default function () {
  // 1. Health check
  const healthRes = http.get(`${BASE_URL}/health`);
  check(healthRes, {
    'health status is 200': (r) => r.status === 200,
    'health body has status ok': (r) => JSON.parse(r.body).status === 'ok',
  });
  errorRate.add(healthRes.status !== 200);

  sleep(0.3);

  // 2. List products
  const listRes = http.get(`${BASE_URL}/products`);
  productListDuration.add(listRes.timings.duration);
  check(listRes, {
    'product list status is 200': (r) => r.status === 200,
    'product list returns array': (r) => Array.isArray(JSON.parse(r.body)),
  });
  errorRate.add(listRes.status !== 200);

  sleep(0.3);

  // 3. Get single product
  const singleRes = http.get(`${BASE_URL}/products/1`);
  check(singleRes, {
    'single product status is 200': (r) => r.status === 200,
    'single product has name': (r) => JSON.parse(r.body).name !== undefined,
  });
  errorRate.add(singleRes.status !== 200);

  sleep(0.4);
}

// ─── HTML Report ───────────────────────────────────────────────────────────────
export function handleSummary(data) {
  return {
    'k6-report.html': htmlReport(data),
  };
}
