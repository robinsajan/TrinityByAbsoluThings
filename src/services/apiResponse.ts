export function resolveApiBaseUrl(configured: string | undefined, production: boolean): string {
  let base = (configured || '').trim() || (production ? 'https://api.absoluthings.co.in/api' : 'http://localhost:5000/api');
  if (!/^https?:\/\//i.test(base)) base = `https://${base}`;
  const url = new URL(base);
  url.pathname = url.pathname.replace(/\/+$/, '') || '/api';
  url.search = '';
  url.hash = '';
  return url.toString().replace(/\/$/, '');
}

export async function readApiJson(response: Response) {
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error(`The backend returned a non-JSON response (HTTP ${response.status}). Check the API URL and backend deployment.`);
  }
  try {
    return await response.json();
  } catch {
    throw new Error('The backend returned an invalid JSON response. Please try again.');
  }
}
