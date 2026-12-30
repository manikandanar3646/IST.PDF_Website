// Single integration point. Connect the existing backend here (include its CSRF token).
// Expected return: { url, filename }
export async function submitTool(toolId, files, options) {
  throw new Error('Processing is not connected in this preview. No file was uploaded.');
}
