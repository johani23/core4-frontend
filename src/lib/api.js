// src/lib/api.js

const BASE_URL = "http://127.0.0.1:8000";

// Generic API helper
export async function apiFetch(path, options = {}) {

  const url = `${BASE_URL}${path}`;

  const config = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  };

  if (options.body) {
    config.body = options.body;
  }

  try {

    const response = await fetch(url, config);

    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || "Request failed");
    }

    return await response.json();

  } catch (error) {

    console.error("API ERROR:", error);
    throw error;

  }

}