export async function predict(data) {
  let res;

  try {
    res = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } catch {
    throw new Error("Cannot connect to the server. Please try again later.");
  }

  if (!res.ok) {
    throw new Error("Something went wrong, please try again.");
  }

  return res.json();
}