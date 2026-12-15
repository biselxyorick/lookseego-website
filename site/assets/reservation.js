(function () {
  const form = document.getElementById("demande");
  const fields = form.querySelector("fieldset");
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById("etat-envoi");
  const failure = document.getElementById("echec-envoi");
  const success = document.getElementById("envoi-confirme");
  const label = button.textContent;
  const date = document.getElementById("f-date");

  function today() {
    return new Intl.DateTimeFormat("fr-CA", {timeZone: "Europe/Zurich"}).format(new Date());
  }
  date.min = today();
  form.addEventListener("input", function (event) {
    event.target.setCustomValidity("");
    failure.hidden = true;
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (fields.disabled || form.hidden) return;
    date.min = today();
    for (const input of form.querySelectorAll("[required]")) {
      input.setCustomValidity(input.value.trim() ? "" : "Merci de remplir ce champ.");
    }
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    for (const [key, value] of data) data.set(key, value.trim());
    const [year, month, day] = date.value.split("-");
    data.set("Date", day + "." + month + "." + year);
    data.set("_subject", "LookSeeGo – Demande de concert du " + data.get("Date") + " – " + data.get("Lieu").slice(0, 80));
    data.set("_url", location.origin + location.pathname);
    failure.hidden = true;
    fields.disabled = true;
    button.textContent = "Envoi en cours…";
    status.textContent = "Envoi en cours…";
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      await send(data, controller.signal);
      form.reset();
      form.hidden = true;
      success.hidden = false;
      success.focus();
    } catch (err) {
      failure.hidden = false;
      failure.focus();
    } finally {
      clearTimeout(timer);
      status.textContent = "";
      button.textContent = label;
      fields.disabled = false;
    }
  });

  document.getElementById("nouvelle-demande").addEventListener("click", function () {
    success.hidden = true;
    form.hidden = false;
    document.getElementById("f-nom").focus();
  });

  async function send(data, signal) {
    // Le formulaire HTML reste utilisable sans JavaScript via l’adresse POST classique.
    const endpoint = new URL(form.action);
    endpoint.pathname = "/ajax" + endpoint.pathname;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
      signal,
      credentials: "omit",
      referrerPolicy: "origin"
    });
    if (!response.ok) throw new Error("Requête refusée");
    const result = await response.json();
    if ((result.success !== true && result.success !== "true") ||
        /activat|confirm your email/i.test(result.message || "")) {
      throw new Error("Envoi non confirmé");
    }
  }
})();
