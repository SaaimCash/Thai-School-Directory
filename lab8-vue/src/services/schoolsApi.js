import { API_URL } from "../config";

export async function fetchSchoolLocation(id) {
  const response = await fetch(`${API_URL}/schools/${id}/location`);

  if (!response.ok) {
    let detail = `HTTP error: ${response.status}`;
    try {
      const body = await response.json();
      if (body.detail) detail = body.detail;
    } catch {
      // keeps default message if the body isn't JSON
    }
    throw new Error(detail);
  }

  return response.json();
}