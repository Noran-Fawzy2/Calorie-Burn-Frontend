export async function predict(data) {
  let res;

  try {
    res = await fetch("/api/Prediction", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  } catch {
    throw new Error(
      "Cannot connect to the backend. Please make sure it is running."
    );
  }

  const responseData = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      responseData.message ||
      responseData.title ||
      responseData.detail ||
      "Prediction failed. Please try again."
    );
  }

  return responseData;
}