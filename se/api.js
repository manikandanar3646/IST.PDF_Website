// Frontend integration boundary. Replace these placeholders with the backend API contract.
// No PDF processing is performed in this frontend starter.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export async function submitPdfJob({ tool, files, options = {} }) {
  if (!API_BASE_URL) {
    throw new Error('Backend API is not connected yet. Configure VITE_API_BASE_URL and the endpoint contract.');
  }
  // Example only — confirm endpoint, field names and response format with backend team.
  const body = new FormData();
  files.forEach(file => body.append('files', file));
  body.append('tool', tool);
  body.append('options', JSON.stringify(options));
  const response = await fetch(`${API_BASE_URL}/api/pdf/${tool}`, { method: 'POST', body });
  if (!response.ok) throw new Error('The request could not be completed.');
  return response;
}