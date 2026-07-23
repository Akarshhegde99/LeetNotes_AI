const API_URL = 'http://localhost:8080/api/generate';

export interface NotesRequest {
  title: string;
  description: string;
  language: string;
  code: string;
}

export interface NotesResponse {
  notes: string;
}

export async function generateNotes(request: NotesRequest): Promise<NotesResponse> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json();
}