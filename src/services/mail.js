export async function sendmail({ payload }) {
  try {
    const res = await fetch(import.meta.env.VITE_BASE_URL, {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) {
      throw new Error("Error al enviar el email");
    }
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
