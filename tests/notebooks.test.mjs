import test from 'node:test';
import assert from 'node:assert/strict';
import { GET } from '../src/app/api/notebooks/[filename]/route.ts';

const get = filename => GET(undefined, { params: Promise.resolve({ filename }) });

test('serves a shipped notebook as JSON', async () => {
  const response = await get('diabetes_analysis.ipynb');
  assert.equal(response.status, 200);
  const notebook = await response.json();
  assert.equal(notebook.nbformat, 4);
  assert.ok(Array.isArray(notebook.cells));
});

test('rejects traversal, arbitrary JSON and unknown notebook names', async () => {
  for (const filename of ['../package.json', '..\\package.json', '%2e%2e%2fpackage.json', '/etc/passwd', 'package.json', 'missing.ipynb']) {
    const response = await get(filename);
    assert.equal(response.status, 404, filename);
    assert.deepEqual(await response.json(), { error: 'Notebook not found' });
  }
});
