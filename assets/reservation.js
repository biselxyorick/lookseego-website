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
    data.set("subject", "LookSeeGo – Demande de concert du " + data.get("Date") + " – " + data.get("Lieu").slice(0, 80));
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
      const message = document.getElementById("motif-echec");
      if (err.status === 429) {
        message.textContent = "Trop de demandes en peu de temps. Réessaie dans quelques minutes.";
      } else if (err.status === 422 || err.status === 400) {
        message.textContent = "Vérifie les informations saisies, en particulier ton adresse e-mail.";
      } else {
        message.textContent = "On n’a pas pu confirmer l’envoi.";
      }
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
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
      signal,
      credentials: "omit",
      referrerPolicy: "origin"
    });
    if (!response.ok) {
      const error = new Error("Envoi refusé");
      error.status = response.status;
      throw error;
    }
    const result = await response.json();
    if (result.ok !== true || result.errors?.length) throw new Error("Envoi non confirmé");
  }
})();
