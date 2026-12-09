import type { NextRequest } from 'next/server.js';
import { NextResponse } from 'next/server.js';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

// Only the educational notebooks shipped with this application are public.
const NOTEBOOKS = new Set([
  'breast_cancer_analysis.ipynb',
  'diabetes_analysis.ipynb',
  'disease_prediction.ipynb',
  'heart_disease_analysis.ipynb',
  'kidney_disease_analysis.ipynb',
  'liver_disease_analysis.ipynb',
  'lung_cancer_analysis.ipynb',
  'parkinsons_analysis.ipynb',
]);

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  if (!NOTEBOOKS.has(filename)) {
    return NextResponse.json({ error: 'Notebook not found' }, { status: 404 });
  }
  try {
    const notebookPath = path.join(process.cwd(), 'Notebook', filename);
    const notebook = JSON.parse(await readFile(notebookPath, 'utf8'));
    return NextResponse.json(notebook);
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return NextResponse.json({ error: 'Notebook not found' }, { status: 404 });
    }
    console.error('Error serving notebook');
    return NextResponse.json({ error: 'Failed to serve notebook file' }, { status: 500 });
  }
}
