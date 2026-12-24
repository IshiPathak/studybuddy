const API_URL = import.meta.env.VITE_API_URL || "https://studybuddy-api-h7s7.onrender.com";

export async function fetchWebpage(url) {

  const response = await fetch(`${API_URL}/api/webpage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ url })
  })

  if (!response.ok) {
    throw new Error("Failed to fetch webpage")
  }

  const data = await response.json()

  return data.content

}