document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const email = form.email.value;
  const password = form.password.value;
  const msg = document.getElementById("msg");
  msg.textContent = "";
  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const json = await res.json().catch(() => ({ message: "Erreur" }));
      msg.textContent = json.message || "Erreur de connexion";
      return;
    }
    const data = await res.json();
    // Stocker le token JWT
    localStorage.setItem("token", data.token);
    // rediriger vers dashboard
    window.location = "/dashboard.html";
  } catch (err) {
    msg.textContent = "Erreur réseau";
  }
});
