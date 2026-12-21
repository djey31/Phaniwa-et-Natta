"use strict";

// Le faire-part s’ouvre sur le monogramme. Les liens directs vers une section
// restent accessibles, et le contenu apparaît normalement si JavaScript est désactivé.
const entryButton = document.getElementById("open-invitation");
const details = document.getElementById("site-details");
function openInvitation() {
  document.documentElement.classList.remove("invitation-gate");
  details.classList.add("revealing");
  window.scrollTo(0, 0);
  document.getElementById("couple-title").focus({preventScroll:true});
  details.addEventListener("animationend", () => details.classList.remove("revealing"), {once:true});
}
entryButton.addEventListener("click", openInvitation);
window.addEventListener("hashchange", () => {
  if (location.hash && document.documentElement.classList.contains("invitation-gate")) {
    document.documentElement.classList.remove("invitation-gate");
  }
});

// Odienné (Côte d’Ivoire) utilise UTC+0. Ce compte à rebours ne dépend pas du fuseau du visiteur.
const weddingTime = new Date("2027-01-28T09:00:00Z").getTime();
const weddingEnd = new Date("2027-01-31T00:00:00Z").getTime();
const units = ["days", "hours", "minutes", "seconds"].map(id => document.getElementById(id));
const status = document.getElementById("countdown-status");
let timer;
function updateCountdown(now = Date.now()) {
  const difference = Math.max(0, weddingTime - now);
  const total = Math.floor(difference / 1000);
  const values = [Math.floor(total / 86400), Math.floor(total % 86400 / 3600), Math.floor(total % 3600 / 60), total % 60];
  units.forEach((unit, i) => { unit.textContent = String(values[i]).padStart(2, "0"); });
  if (now >= weddingTime) {
    status.textContent = now < weddingEnd ? "C’est le grand jour ! Que la joie soit au rendez-vous." : "Merci à tous pour vos prières et vos bénédictions.";
    if (timer) clearInterval(timer);
    return false;
  }
  return true;
}
if (updateCountdown()) timer = setInterval(updateCountdown, 1000);

// GitHub Pages n’a pas de serveur de formulaires. WhatsApp prépare un message,
// et l’invité choisit lui-même de l’envoyer au premier numéro de renseignements.
const rsvpForm = document.getElementById("rsvp-form");
const guestName = document.getElementById("guest-name");
document.getElementById("rsvp-submit").disabled = false;
guestName.addEventListener("input", () => guestName.setCustomValidity(""));
rsvpForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = guestName.value.trim();
  if (!name) {
    guestName.setCustomValidity("Veuillez saisir votre nom et prénom.");
    guestName.reportValidity();
    return;
  }
  const attendance = document.getElementById("attendance").value;
  if (!attendance) return;
  const message = "Bonjour, je m’appelle " + name + ".\n" + attendance + "\nMerci pour l’invitation au mariage de Phaniwa Zié et Natta.";
  const url = "https://wa.me/2250748314512?text=" + encodeURIComponent(message);
  document.getElementById("rsvp-message").textContent = "Votre message est prêt. Envoyez-le depuis WhatsApp pour transmettre votre réponse.";
  window.location.href = url;
});

const posterDialog = document.getElementById("poster-dialog");
const posterLink = document.getElementById("poster-link");
if (typeof posterDialog.showModal === "function") {
  posterLink.addEventListener("click", event => { event.preventDefault(); posterDialog.showModal(); });
  document.getElementById("close-poster").addEventListener("click", () => posterDialog.close());
}

// Le partage fonctionne sur les téléphones compatibles ou copie le lien sur les autres navigateurs.
const shareButton = document.getElementById("share-button");
const shareStatus = document.getElementById("share-status");
if (navigator.share || navigator.clipboard) {
  shareButton.hidden = false;
  shareButton.addEventListener("click", async () => {
    const url = new URL(location.href);
    url.hash = "";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Mariage de Phaniwa Zié & Natta", text: "28 et 30 janvier 2027 à Odienné", url: url.href });
      } else {
        await navigator.clipboard.writeText(url.href);
        shareStatus.textContent = "Lien de l’invitation copié.";
      }
    } catch (error) {
      if (error.name !== "AbortError") shareStatus.textContent = "Vous pouvez partager l’adresse de cette page depuis votre navigateur.";
    }
  });
}
