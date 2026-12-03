/**
 * Portfolio Shared Core
 * Dynamic calculations, command palette & Full-Text Search Engine
 */

// Data generated at build time from src/data (served as portfolio-data.js, loaded first)
const PORTFOLIO_CONFIG = window.PORTFOLIO_DATA.config;

/**
 * Utilitaire global d'échappement HTML pour éviter les failles XSS et les ReferenceErrors
 */
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Index de recherche plein texte, défini dans src/data/search-index.ts
 */
const SEARCH_INDEX = window.PORTFOLIO_DATA.searchIndex;

/**
 * Nettoie et normalise une chaîne (minuscules, sans accents, caractères spéciaux assainis)
 */
function normalizeText(text = "") {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Vérifie si un mot/token correspond au texte cible avec tolérance pluriel/singulier
 */
function matchToken(targetText, token) {
  if (!targetText || !token) return false;
  const normTarget = normalizeText(targetText);
  const normToken = normalizeText(token);
  if (!normToken) return false;

  // Correspondance directe
  if (normTarget.includes(normToken)) return true;

  // Tolérance pluriel/singulier en 's' (ex: critiques <-> critique, tests <-> test)
  if (normToken.length > 3 && normToken.endsWith("s")) {
    if (normTarget.includes(normToken.slice(0, -1))) return true;
  }
  // Tolérance singulier recherché dans pluriel
  if (normTarget.length > 3 && normTarget.endsWith("s")) {
    if (normTarget.slice(0, -1) === normToken) return true;
  }

  // Tolérance en 'x' (ex: travaux, métaux)
  if (normToken.length > 4 && normToken.endsWith("x")) {
    if (normTarget.includes(normToken.slice(0, -1))) return true;
  }

  return false;
}

/**
 * Extrait un extrait pertinent (snippet) autour du mot trouvé, style grep
 */
function extractSnippet(fullText, query) {
  if (!fullText || !query) return "";
  const words = fullText.split(/\s+/);
  const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return "";

  let matchIndex = -1;
  for (let i = 0; i < words.length; i++) {
    for (const token of tokens) {
      if (matchToken(words[i], token)) {
        matchIndex = i;
        break;
      }
    }
    if (matchIndex !== -1) break;
  }

  if (matchIndex === -1) return "";

  const start = Math.max(0, matchIndex - 5);
  const end = Math.min(words.length, matchIndex + 7);
  let snippet = words.slice(start, end).join(" ");
  if (start > 0) snippet = "..." + snippet;
  if (end < words.length) snippet = snippet + "...";
  return snippet;
}

/**
 * Calcule dynamiquement le nombre d'années d'expérience
 * à partir du début de carrière (Capgemini 08/2016)
 */
function getYearsOfExperience(startDateStr = PORTFOLIO_CONFIG.careerStartDate) {
  const start = new Date(startDateStr);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const m = now.getMonth() - start.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < start.getDate())) {
    years--;
  }
  return Math.max(1, years);
}

/**
 * Met à jour tous les compteurs et textes dynamiques sur la page
 */
function updateDynamicContent() {
  const years = getYearsOfExperience();
  const yearsPlus = `${years}+`;

  document.querySelectorAll("[data-dynamic-years]").forEach((el) => {
    el.textContent = yearsPlus;
  });

  document.querySelectorAll("[data-dynamic-years-text]").forEach((el) => {
    const template = el.getAttribute("data-dynamic-years-text");
    if (template) {
      el.textContent = template.replace("{years}", yearsPlus);
    } else {
      el.textContent = `${yearsPlus} ans`;
    }
  });

  document.querySelectorAll("[data-current-year], #currentYear").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/**
 * Toast de notification
 */
let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add("show");
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/**
 * Initialisation au chargement du DOM
 */
document.addEventListener("DOMContentLoaded", () => {
  updateDynamicContent();

  // Initialisation du modal formulaire de contact
  initContactModal();

  // Initialisation du modal QR Code & Partage
  initQrModal();

  // Initialisation de la section Catch My Stack (Stack Hunter)
  initStackHunter();

  // Initialisation du hover mini-window YouTube
  initYouTubePreview();

  // Initialisation du menu de téléchargement du CV (FR / EN)
  initCvDropdown();

  // Initialisation du parcours temporel interactif (Time Travel Timeline)
  initInteractiveTimeline();

  // Initialisation de l'Espace Formations (Catalogue & Playlist Studio)
  initFormationsPage();

  // Spotlight Linear sur les cartes
  const cards = document.querySelectorAll(".link-card");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  // Initialisation du Command Palette avec moteur plein texte
  initCommandPalette();
});

/**
 * Gestion du Popup Modal Formulaire de Contact (Linear Style)
 */
function initContactModal() {
  ensureContactModalHtml();

  const modal = document.getElementById("contactModal");
  if (!modal) return;

  const form = document.getElementById("contactForm");
  const successState = document.getElementById("contactSuccessState");
  const closeBtn = document.getElementById("closeContactModal");
  const cancelBtn = document.getElementById("cancelContactBtn");
  const closeSuccessBtn = document.getElementById("closeSuccessBtn");
  const submitBtn = document.getElementById("submitContactBtn");
  const errorAlert = document.getElementById("contactFormError");

  // Champs de formulaire
  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const subjectInput = document.getElementById("contactSubject");
  const messageInput = document.getElementById("contactMessage");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");

  function openContact() {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // Réinitialise l'état si déjà envoyé
    if (form && successState && successState.style.display !== "none") {
      form.reset();
      form.style.display = "flex";
      successState.style.display = "none";
      if (errorAlert) errorAlert.style.display = "none";
      if (submitBtn) {
        submitBtn.disabled = false;
        const btnText = submitBtn.querySelector(".btn-text");
        const btnSpinner = submitBtn.querySelector(".btn-spinner");
        if (btnText) btnText.textContent = "Envoyer le message";
        if (btnSpinner) btnSpinner.style.display = "none";
      }
      clearErrors();
    }

    setTimeout(() => {
      if (nameInput) nameInput.focus();
    }, 150);
  }

  function closeContact() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (errorAlert) errorAlert.style.display = "none";
    clearErrors();
  }

  function clearErrors() {
    [nameInput, emailInput, messageInput].forEach((input) => {
      if (input) input.classList.remove("invalid");
    });
    if (nameError) nameError.textContent = "";
    if (emailError) emailError.textContent = "";
    if (messageError) messageError.textContent = "";
    if (errorAlert) errorAlert.style.display = "none";
  }

  // Fonctions globales
  window.openContactModal = openContact;
  window.closeContactModal = closeContact;

  // Attachement des écouteurs sur tous les déclencheurs
  document.querySelectorAll("[data-open-contact], #openContactBtn, #cmdOpenContact").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const palette = document.getElementById("cmdPalette");
      if (palette && palette.classList.contains("show")) {
        palette.classList.remove("show");
      }
      openContact();
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeContact);
  if (cancelBtn) cancelBtn.addEventListener("click", closeContact);
  if (closeSuccessBtn) closeSuccessBtn.addEventListener("click", closeContact);

  // Fermeture clic dehors
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeContact();
    }
  });

  // Touche ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      closeContact();
    }
  });

  // Validation en direct
  if (nameInput) {
    nameInput.addEventListener("input", () => {
      if (nameInput.value.trim().length >= 2) {
        nameInput.classList.remove("invalid");
        if (nameError) nameError.textContent = "";
      }
    });
  }

  if (emailInput) {
    emailInput.addEventListener("input", () => {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailPattern.test(emailInput.value.trim())) {
        emailInput.classList.remove("invalid");
        if (emailError) emailError.textContent = "";
      }
    });
  }

  if (messageInput) {
    messageInput.addEventListener("input", () => {
      if (messageInput.value.trim().length >= 5) {
        messageInput.classList.remove("invalid");
        if (messageError) messageError.textContent = "";
      }
    });
  }

  // Soumission
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearErrors();

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const subjectVal = subjectInput ? subjectInput.value.trim() : "";
      const messageVal = messageInput ? messageInput.value.trim() : "";

      let isValid = true;

      if (!nameVal || nameVal.length < 2) {
        if (nameInput) nameInput.classList.add("invalid");
        if (nameError) nameError.textContent = "Veuillez indiquer votre nom ou société.";
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailPattern.test(emailVal)) {
        if (emailInput) emailInput.classList.add("invalid");
        if (emailError) emailError.textContent = "Veuillez entrer une adresse email valide.";
        isValid = false;
      }

      if (!messageVal || messageVal.length < 5) {
        if (messageInput) messageInput.classList.add("invalid");
        if (messageError) messageError.textContent = "Veuillez saisir votre message (min. 5 caractères).";
        isValid = false;
      }

      if (!isValid) return;

      const btnText = submitBtn.querySelector(".btn-text");
      const btnSpinner = submitBtn.querySelector(".btn-spinner");
      submitBtn.disabled = true;
      if (btnText) btnText.textContent = "Envoi en cours...";
      if (btnSpinner) btnSpinner.style.display = "inline-block";
      if (errorAlert) errorAlert.style.display = "none";

      const payload = {
        name: nameVal,
        email: emailVal,
        subject: subjectVal || "Nouveau message portfolio",
        message: messageVal
      };

      let sent = false;
      let lastErrorMessage = "";

      // Envoi du formulaire vers FormSubmit (avec journalisation locale si en dev)
      const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
      if (isLocal) {
        // Enregistre en local dans la console de serve.js
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).catch(() => {});
      }

      const key = PORTFOLIO_CONFIG.web3formsKey;
      const isWeb3FormsConfigured = key && !key.startsWith("__WEB3FORMS");

      if (isWeb3FormsConfigured) {
        // Envoi rapide via l'API Web3Forms (~150ms)
        try {
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({
              access_key: key,
              name: payload.name,
              email: payload.email,
              subject: payload.subject,
              message: payload.message,
              from_name: payload.name,
              botcheck: ""
            })
          });

          const data = await res.json().catch(() => null);
          if (res.ok && data && (data.success === true || data.success === "true")) {
            sent = true;
          } else {
            lastErrorMessage = data && data.message ? data.message : `Erreur Web3Forms (code ${res.status})`;
          }
        } catch (err) {
          console.warn("Erreur Web3Forms:", err);
          lastErrorMessage = "Erreur de connexion lors de l'envoi du message.";
        }
      } else {
        // En développement local sans la clé injectée
        if (isLocal) {
          sent = true;
        } else {
          lastErrorMessage = "Configuration du formulaire en cours (clé Web3Forms manquante).";
        }
      }

      submitBtn.disabled = false;
      if (btnText) btnText.textContent = "Envoyer le message";
      if (btnSpinner) btnSpinner.style.display = "none";

      if (sent) {
        form.style.display = "none";
        if (successState) successState.style.display = "flex";
      } else {
        const mailtoUrl = `mailto:${PORTFOLIO_CONFIG.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent("De : " + payload.name + " <" + payload.email + ">\n\n" + payload.message)}`;
        if (errorAlert) {
          errorAlert.innerHTML = `⚠️ <strong>Échec d'envoi :</strong> ${lastErrorMessage}<br><br><a href="${mailtoUrl}" style="color: #fff; text-decoration: underline; font-weight: 600;">Cliquez ici pour l'envoyer directement via votre messagerie</a>.`;
          errorAlert.style.display = "block";
        }
      }
    });
  }
}

/**
 * Assure que le markup du modal de contact est présent sur la page
 */
function ensureContactModalHtml() {
  if (document.getElementById("contactModal")) return;

  const modalHtml = `
    <div id="contactModal" class="contact-modal-backdrop" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="contactModalTitle">
      <div class="contact-modal-card">
        <div class="contact-modal-header">
          <div class="contact-modal-title-group">
            <div class="contact-modal-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div>
              <h3 id="contactModalTitle" class="contact-modal-title">Envoyer un message</h3>
              <p class="contact-modal-subtitle">Une opportunité, un projet ou une question ? Écrivez-moi directement.</p>
            </div>
          </div>
          <button type="button" class="contact-modal-close" id="closeContactModal" aria-label="Fermer la fenêtre">
            <span class="cmd-kbd-badge">ESC</span>
          </button>
        </div>

        <div class="contact-modal-body">
          <form id="contactForm" class="contact-form" novalidate>
            <div class="contact-form-grid">
              <div class="contact-field">
                <label for="contactName">Votre Nom / Société <span class="required">*</span></label>
                <input
                  type="text"
                  id="contactName"
                  name="name"
                  placeholder="Ex: Thomas Laurent"
                  required
                  autocomplete="name"
                />
                <span class="contact-field-error" id="nameError"></span>
              </div>

              <div class="contact-field">
                <label for="contactEmail">Votre Adresse Email <span class="required">*</span></label>
                <input
                  type="email"
                  id="contactEmail"
                  name="email"
                  placeholder="Ex: thomas@entreprise.com"
                  required
                  autocomplete="email"
                />
                <span class="contact-field-error" id="emailError"></span>
              </div>
            </div>

            <div class="contact-field">
              <label for="contactSubject">Objet du message</label>
              <input
                type="text"
                id="contactSubject"
                name="subject"
                placeholder="Ex: Mission SDET, Collaboration, Question tech..."
              />
            </div>

            <div class="contact-field">
              <label for="contactMessage">Votre Message <span class="required">*</span></label>
              <textarea
                id="contactMessage"
                name="message"
                rows="4"
                placeholder="Décrivez votre besoin, votre projet ou votre question..."
                required
              ></textarea>
              <span class="contact-field-error" id="messageError"></span>
            </div>

            <div id="contactFormError" class="contact-form-alert error" style="display: none;"></div>

            <div class="contact-form-footer">
              <button type="button" class="contact-btn-ghost" id="cancelContactBtn">Annuler</button>
              <button type="submit" class="contact-btn-primary" id="submitContactBtn">
                <span class="btn-text">Envoyer le message</span>
                <span class="btn-spinner" style="display: none;"></span>
              </button>
            </div>
          </form>

          <div id="contactSuccessState" class="contact-success-state" style="display: none;">
            <div class="success-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h4>Message envoyé avec succès !</h4>
            <p>Merci pour votre message. Je vous répondrai dans les plus brefs délais sur votre adresse email.</p>
            <button type="button" class="contact-btn-primary" id="closeSuccessBtn">Fermer</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHtml);
}

/**
 * Gestion du Modal QR Code & Partage (Linear Style)
 */
function initQrModal() {
  ensureQrModalHtml();

  const modal = document.getElementById("qrModal");
  if (!modal) return;

  const closeBtn = document.getElementById("closeQrModal");
  const copyBtn = document.getElementById("copyQrUrlBtn");
  const openButtons = document.querySelectorAll("[data-open-qr], #openQrBtn");

  function openQr() {
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeQr() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openButtons.forEach((btn) => btn.addEventListener("click", openQr));
  if (closeBtn) closeBtn.addEventListener("click", closeQr);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeQr();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeQr();
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const url = "https://anassasrir.github.io/";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          showToast("Lien du portfolio copié dans le presse-papier !");
        }).catch(() => {
          fallbackCopyText(url);
        });
      } else {
        fallbackCopyText(url);
      }
    });
  }

  function fallbackCopyText(text) {
    const dummy = document.createElement("input");
    document.body.appendChild(dummy);
    dummy.value = text;
    dummy.select();
    document.execCommand("copy");
    document.body.removeChild(dummy);
    showToast("Lien du portfolio copié dans le presse-papier !");
  }

  // Rendre accessible globalement
  window.openQrModal = openQr;
  window.closeQrModal = closeQr;
}

/**
 * Assure que le markup du modal QR Code est présent sur la page
 */
function ensureQrModalHtml() {
  if (document.getElementById("qrModal")) return;

  const modalHtml = `
    <div id="qrModal" class="cmd-palette-backdrop qr-modal-backdrop" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="qrModalTitle">
      <div class="cmd-palette-modal qr-modal-card">
        <div class="qr-modal-header">
          <div class="qr-modal-title-group">
            <span class="qr-modal-dot">●</span>
            <span id="qrModalTitle" class="qr-modal-title">Partager le Portfolio</span>
          </div>
          <button class="qr-modal-close" id="closeQrModal" aria-label="Fermer">✕</button>
        </div>

        <div class="qr-modal-body">
          <div class="qr-modal-profile">
            <div class="qr-modal-avatar-frame">
              <img src="anass-bw-transparent.png" alt="Anass Asrir" class="qr-modal-avatar">
            </div>
            <div class="qr-modal-profile-text">
              <h3 class="qr-modal-name">Anass Asrir</h3>
              <p class="qr-modal-role">Head of QA &amp; SDET Architect</p>
            </div>
          </div>

          <div class="qr-modal-box">
            <img src="qr/qrcode-light.png" alt="QR Code Portfolio" class="qr-modal-img" width="210" height="210">
          </div>

          <div class="qr-modal-url-pill">
            <span class="qr-url-icon">🔗</span>
            <span class="qr-url-text">anassasrir.github.io</span>
          </div>

          <p class="qr-modal-hint">Scannez avec l'appareil photo de votre smartphone pour ouvrir le portfolio instantanément.</p>

          <div class="qr-modal-actions">
            <button class="social-button highlight" id="copyQrUrlBtn" type="button">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span>Copier le lien</span>
            </button>
            <a href="qr/qrcode-light.png" download="QR-Code-Anass-Asrir.png" class="social-button">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>Télécharger QR (PNG)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHtml);
}


/**
 * Moteur de Recherche Plein Texte avec Scoring & Snippets d'Extrait
 */
function searchPortfolio(rawQuery = "") {
  const cleanQuery = normalizeText(rawQuery);
  if (!cleanQuery) {
    return SEARCH_INDEX.map((item) => ({ ...item, displaySubtitle: item.subtitle }));
  }

  const tokens = cleanQuery.split(/\s+/).filter(Boolean);
  const scoredResults = [];

  for (const item of SEARCH_INDEX) {
    let itemScore = 0;
    let matchedAllTokens = true;
    let matchedInContent = false;

    for (const token of tokens) {
      let tokenScore = 0;

      // 1. Titre
      if (matchToken(item.title, token)) {
        tokenScore += 100;
      }

      // 2. Mots-clés taggués
      for (const kw of item.keywords) {
        if (matchToken(kw, token)) {
          tokenScore += 50;
          break;
        }
      }

      // 3. Catégorie
      if (matchToken(item.category, token)) {
        tokenScore += 30;
      }

      // 4. Sous-titre
      if (matchToken(item.subtitle, token)) {
        tokenScore += 25;
      }

      // 5. Recherche Plein Texte intégrale (content / bullets)
      if (item.content && matchToken(item.content, token)) {
        tokenScore += 35;
        matchedInContent = true;
      }

      if (tokenScore === 0) {
        matchedAllTokens = false;
        break;
      }

      itemScore += tokenScore;
    }

    if (matchedAllTokens && itemScore > 0) {
      let displaySubtitle = item.subtitle;

      // Si le terme a été trouvé dans le corps du texte (ex: "critiques", "rétroaction"),
      // on affiche l'extrait grep en sous-titre !
      if (matchedInContent && item.content) {
        const snippet = extractSnippet(item.content, cleanQuery);
        if (snippet) {
          displaySubtitle = `Extrait : "${snippet}"`;
        }
      }

      scoredResults.push({
        item: { ...item, displaySubtitle },
        score: itemScore
      });
    }
  }

  // Tri par pertinence décroissante
  scoredResults.sort((a, b) => b.score - a.score);

  return scoredResults.map((r) => r.item);
}

/**
 * Gestion du Command Palette & Navigation au Clavier
 */
function initCommandPalette() {
  const cmdPalette = document.getElementById("cmdPalette");
  const cmdInput = document.getElementById("cmdSearchInput");
  const cmdResultsList = document.getElementById("cmdResultsList");
  const openCmdBtn = document.getElementById("openCmdBtn");
  if (!cmdPalette || !cmdResultsList) return;

  let selectedIndex = 0;
  let currentFilteredItems = [];

  function openPalette() {
    cmdPalette.classList.add("active");
    if (cmdInput) {
      cmdInput.value = "";
      renderSearchResults("");
      setTimeout(() => cmdInput.focus(), 50);
    }
  }

  function closePalette() {
    cmdPalette.classList.remove("active");
  }

  if (openCmdBtn) openCmdBtn.addEventListener("click", openPalette);

  // Raccourcis clavier globaux (Ctrl+K ou ⌘K)
  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdPalette.classList.contains("active")) {
        closePalette();
      } else {
        openPalette();
      }
    }
    if (e.key === "Escape" && cmdPalette.classList.contains("active")) {
      closePalette();
    }
  });

  cmdPalette.addEventListener("click", (e) => {
    if (e.target === cmdPalette) closePalette();
  });

  // Écoute de l'input de recherche
  if (cmdInput) {
    cmdInput.addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    // Navigation au clavier
    cmdInput.addEventListener("keydown", (e) => {
      if (!currentFilteredItems.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % currentFilteredItems.length;
        updateItemSelection();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + currentFilteredItems.length) % currentFilteredItems.length;
        updateItemSelection();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (currentFilteredItems[selectedIndex]) {
          executeCommand(currentFilteredItems[selectedIndex]);
        }
      }
    });
  }

  function updateItemSelection() {
    const renderedItems = cmdResultsList.querySelectorAll(".cmd-item");
    renderedItems.forEach((el, idx) => {
      if (idx === selectedIndex) {
        el.classList.add("selected");
        el.scrollIntoView({ block: "nearest" });
      } else {
        el.classList.remove("selected");
      }
    });
  }

  /**
   * Rendu visuel des résultats dans la palette
   */
  function renderSearchResults(rawQuery = "") {
    currentFilteredItems = searchPortfolio(rawQuery);
    selectedIndex = 0;

    if (!currentFilteredItems.length) {
      cmdResultsList.innerHTML = `
        <div style="padding: 2.25rem 1rem; text-align: center; color: var(--text-muted); font-size: 0.875rem;">
          Aucun résultat pour <strong style="color: var(--text-primary);">"${escapeHtml(rawQuery)}"</strong>.<br>
          <div style="margin-top: 0.75rem; display: flex; gap: 0.4rem; justify-content: center; flex-wrap: wrap;">
            <span class="cmd-kbd-badge" style="cursor: pointer;" onclick="document.getElementById('cmdSearchInput').value='critiques'; document.getElementById('cmdSearchInput').dispatchEvent(new Event('input'));">critiques</span>
            <span class="cmd-kbd-badge" style="cursor: pointer;" onclick="document.getElementById('cmdSearchInput').value='youtube'; document.getElementById('cmdSearchInput').dispatchEvent(new Event('input'));">youtube</span>
            <span class="cmd-kbd-badge" style="cursor: pointer;" onclick="document.getElementById('cmdSearchInput').value='capgemini'; document.getElementById('cmdSearchInput').dispatchEvent(new Event('input'));">capgemini</span>
            <span class="cmd-kbd-badge" style="cursor: pointer;" onclick="document.getElementById('cmdSearchInput').value='cypress'; document.getElementById('cmdSearchInput').dispatchEvent(new Event('input'));">cypress</span>
            <span class="cmd-kbd-badge" style="cursor: pointer;" onclick="document.getElementById('cmdSearchInput').value='experience'; document.getElementById('cmdSearchInput').dispatchEvent(new Event('input'));">experience</span>
          </div>
        </div>
      `;
      return;
    }

    // Regroupement par catégorie
    const groups = {};
    currentFilteredItems.forEach((item, index) => {
      const cat = item.category || "Général";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push({ item, globalIndex: index });
    });

    let html = "";
    Object.keys(groups).forEach((catName) => {
      html += `<div class="cmd-group-label">${escapeHtml(catName)}</div>`;
      groups[catName].forEach(({ item, globalIndex }) => {
        const isSelected = globalIndex === selectedIndex ? "selected" : "";
        html += `
          <div class="cmd-item ${isSelected}" data-index="${globalIndex}" role="button" tabindex="0">
            <div class="cmd-item-left">
              <span class="cmd-item-icon">${item.icon}</span>
              <div>
                <span class="cmd-item-title">${escapeHtml(item.title)}</span>
                <span class="cmd-item-subtitle">${escapeHtml(item.displaySubtitle || item.subtitle)}</span>
              </div>
            </div>
            <span class="cmd-item-action">${escapeHtml(item.action)}</span>
          </div>
        `;
      });
    });

    cmdResultsList.innerHTML = html;

    // Événements clic & survol
    cmdResultsList.querySelectorAll(".cmd-item").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = parseInt(el.getAttribute("data-index"), 10);
        if (currentFilteredItems[idx]) {
          executeCommand(currentFilteredItems[idx]);
        }
      });
      el.addEventListener("mouseenter", () => {
        selectedIndex = parseInt(el.getAttribute("data-index"), 10);
        updateItemSelection();
      });
    });
  }

  /**
   * Exécution de l'action sélectionnée (URL, ancre ou fonction)
   */
  function executeCommand(item) {
    closePalette();

    if (item.url === "action:open-contact" || item.url === "action:copy-email") {
      if (window.openContactModal) {
        window.openContactModal();
      }
      return;
    }

    if (item.id === "action-qr" || item.url === "#qr") {
      if (typeof window.openQrModal === "function") {
        window.openQrModal();
      }
      return;
    }

    if (item.url.startsWith("http")) {
      window.open(item.url, "_blank", "noopener,noreferrer");
      return;
    }

    // Gestion intelligente des ancres internes (/about#capgemini)
    if (item.url.includes("#")) {
      const [path, hash] = item.url.split("#");
      const currentPath = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "");
      const targetPath = path.replace(/\/$/, "");

      if (currentPath === targetPath || (currentPath === "" && targetPath === "/about")) {
        const targetEl = document.getElementById(hash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
          window.location.hash = hash;
          return;
        }
      }
    }

    window.location.href = item.url;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Rendu initial par défaut
  renderSearchResults("");
}

/**
 * =========================================================================
 * Hover Mini-Window Video Preview pour YouTube
 * =========================================================================
 */
/**
 * =========================================================================
 * Hover & Interactive Video Preview pour YouTube
 * - Clic sur le bouton : Bascule (toggle) de la popup SANS redirection vers YouTube
 * - Miniature interactive : Lancement direct du lecteur vidéo dans la popup
 * - Modules cliquables avec flèche externe vers les vidéos respectives
 * - Hover fluide avec pont invisible et debounce anti-disparition
 * =========================================================================
 */
function initYouTubePreview() {
  const wrapper = document.getElementById("ytPreviewWrapper");
  const popover = document.getElementById("ytMiniWindow");
  const ytBtn = document.getElementById("youtubeLink");
  const closeBtn = document.getElementById("closeYtMiniBtn");
  const bannerTrigger = document.getElementById("ytBannerTrigger");
  const embedFrame = document.getElementById("ytMiniEmbedFrame");
  const iframePlayer = document.getElementById("ytIframePlayer");
  const stopVideoBtn = document.getElementById("ytStopVideoBtn");
  const backdrop = document.getElementById("ytMobileBackdrop");

  if (!wrapper || !popover || !ytBtn) return;

  let isPinnedOpen = false;

  function clampPopoverToViewport() {
    if (!popover.classList.contains("is-active")) return;
    if (window.innerWidth <= 640) return; // Sur mobile <= 640px c'est déjà un modal centré

    // Calcul direct et exact indépendant des transitions CSS
    const wrapperRect = wrapper.getBoundingClientRect();
    const naturalBottom = wrapperRect.top - 14;
    const naturalTop = naturalBottom - popover.offsetHeight;
    const minTop = 16;

    if (naturalTop < minTop) {
      const shiftY = Math.round(minTop - naturalTop);
      popover.style.setProperty("--yt-shift-y", `${shiftY}px`);
      popover.classList.add("is-shifted");
    } else {
      popover.style.setProperty("--yt-shift-y", "0px");
      popover.classList.remove("is-shifted");
    }
  }

  function openPopover() {
    popover.classList.add("is-active");
    if (backdrop) backdrop.classList.add("is-active");
    ytBtn.setAttribute("aria-expanded", "true");
    clampPopoverToViewport();
    setTimeout(clampPopoverToViewport, 100);
    setTimeout(clampPopoverToViewport, 260);
  }

  function closePopover() {
    popover.classList.remove("is-active");
    popover.classList.remove("is-video-playing");
    popover.classList.remove("is-shifted");
    popover.style.setProperty("--yt-shift-y", "0px");
    if (backdrop) backdrop.classList.remove("is-active");
    ytBtn.setAttribute("aria-expanded", "false");
    isPinnedOpen = false;
    stopVideo();
  }

  function togglePopover(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (popover.classList.contains("is-active")) {
      closePopover();
    } else {
      isPinnedOpen = true;
      openPopover();
    }
  }

  function playVideo() {
    if (bannerTrigger && embedFrame && iframePlayer) {
      bannerTrigger.style.display = "none";
      embedFrame.style.display = "block";
      const src = iframePlayer.getAttribute("data-src");
      if (src && !iframePlayer.hasAttribute("src")) {
        iframePlayer.setAttribute("src", src);
      }
      isPinnedOpen = true; // Garde ouvert pendant la lecture
      popover.classList.add("is-video-playing");
      clampPopoverToViewport();
      setTimeout(clampPopoverToViewport, 100);
      setTimeout(clampPopoverToViewport, 260);
    }
  }

  function stopVideo() {
    if (bannerTrigger && embedFrame && iframePlayer) {
      iframePlayer.removeAttribute("src");
      embedFrame.style.display = "none";
      bannerTrigger.style.display = "flex";
      popover.classList.remove("is-video-playing");
      popover.classList.remove("is-shifted");
      popover.style.setProperty("--yt-shift-y", "0px");
      clampPopoverToViewport();
      setTimeout(clampPopoverToViewport, 100);
      setTimeout(clampPopoverToViewport, 260);
    }
  }

  window.addEventListener("resize", clampPopoverToViewport);

  // 1. Clic sur le bouton principal YouTube : Toggle sans quitter la page
  ytBtn.addEventListener("click", togglePopover);

  // 2. Bouton de fermeture en haut à droite de la popup
  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closePopover();
    });
  }

  // Clic sur l'arrière-plan mobile pour fermer
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      e.stopPropagation();
      closePopover();
    });
  }

  // 3. Clic sur la miniature pour lancer la vidéo dans la fenêtre
  if (bannerTrigger) {
    bannerTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      playVideo();
    });
    bannerTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        playVideo();
      }
    });
  }

  // 4. Bouton pour réduire le lecteur vidéo
  if (stopVideoBtn) {
    stopVideoBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stopVideo();
    });
  }

  // 5. Gestion du survol souris (Desktop) avec debounce et sécurité pendant lecture
  let hoverTimer = null;
  const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  if (!isTouchDevice) {
    wrapper.addEventListener("mouseenter", () => {
      clearTimeout(hoverTimer);
      openPopover();
    });

    wrapper.addEventListener("mouseleave", () => {
      // Si la vidéo est en lecture ou si l'utilisateur a cliqué pour épingler, ne pas fermer au survol
      if (isPinnedOpen || (embedFrame && embedFrame.style.display === "block")) {
        return;
      }
      hoverTimer = setTimeout(() => {
        closePopover();
      }, 250);
    });
  }

  // 6. Clic en dehors pour fermer
  document.addEventListener("click", (e) => {
    if (!wrapper.contains(e.target)) {
      closePopover();
    }
  });

  // 7. Touche Échap pour fermer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popover.classList.contains("is-active")) {
      closePopover();
    }
  });
}

/**
 * =========================================================================
 * Interactive Gamified Stack Explorer: Catch My Stack (Stack Hunter)
 * Inspiré du "Bug Hunter", avec logos des stacks, squash effect, popover
 * de métriques d'usage par entreprise et compteur gamifié.
 * =========================================================================
 */
function initStackHunter() {
  const arenaWrap = document.getElementById("shArenaWrap");
  const arena = document.getElementById("shArena");
  const popover = document.getElementById("shPopover");
  const scoreCurrentEl = document.getElementById("shScoreCurrent");
  const scoreTotalEl = document.getElementById("shScoreTotal");
  const soundToggleBtn = document.getElementById("shSoundToggle");
  const soundIconEl = document.getElementById("shSoundIcon");
  const resetBtn = document.getElementById("shResetBtn");

  if (!arenaWrap || !arena || !popover) return;

  // Technologies du jeu, définies dans src/data/stacks.ts
  const STACKS = window.PORTFOLIO_DATA.stacks;

  if (scoreTotalEl) {
    scoreTotalEl.textContent = String(STACKS.length);
  }

  // État du son (synthétiseur Web Audio API)
  let soundEnabled = localStorage.getItem("sh_sound") !== "off";
  updateSoundIcon();

  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem("sh_sound", soundEnabled ? "on" : "off");
    updateSoundIcon();
  });

  function updateSoundIcon() {
    soundIconEl.textContent = soundEnabled ? "🔊" : "🔇";
    soundToggleBtn.title = soundEnabled ? "Couper le son" : "Activer le son";
  }

  function playPopSound() {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1180, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    } catch (e) {}
  }

  // Création des objets et de la physique
  const itemElements = [];
  const ITEM_SIZE = 44;
  let arenaWidth = arenaWrap.clientWidth || 600;
  let arenaHeight = arenaWrap.clientHeight || 400;

  function updateArenaDimensions() {
    arenaWidth = arenaWrap.clientWidth || 600;
    arenaHeight = arenaWrap.clientHeight || 400;
  }
  window.addEventListener("resize", updateArenaDimensions);

  // Initialisation des éléments
  arena.innerHTML = "";
  STACKS.forEach((stack, index) => {
    const el = document.createElement("div");
    el.className = "sh-item";
    el.title = `${stack.name} — Cliquez pour capturer !`;
    el.setAttribute("data-id", stack.id);
    el.innerHTML = `<img src="${stack.icon}" alt="${escapeHtml(stack.name)}" class="sh-icon-img" loading="eager" draggable="false" />`;

    // Position initiale aléatoire bien répartie
    const cols = 6;
    const row = Math.floor(index / cols);
    const col = index % cols;
    const startX = Math.max(10, Math.min(arenaWidth - ITEM_SIZE - 10, (col * (arenaWidth / cols)) + (Math.random() * 30 - 15)));
    const startY = Math.max(10, Math.min(arenaHeight - ITEM_SIZE - 10, (row * (arenaHeight / Math.ceil(STACKS.length / cols))) + (Math.random() * 25 - 12)));

    // Vélocité aléatoire douce
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.35 + Math.random() * 0.45;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;

    const itemObj = {
      data: stack,
      el: el,
      x: startX,
      y: startY,
      vx: vx,
      vy: vy,
      isHovered: false,
      isCaptured: false
    };

    el.style.transform = `translate3d(${startX}px, ${startY}px, 0)`;

    // Événements Hover
    el.addEventListener("mouseenter", () => {
      itemObj.isHovered = true;
      el.classList.add("is-hovered");
      showPopover(itemObj);
    });

    el.addEventListener("mouseleave", () => {
      itemObj.isHovered = false;
      el.classList.remove("is-hovered");
      scheduleHidePopover();
    });

    // Événement Click / Tap (Capture / Squash & Stop immédiat)
    function handleCapture(e) {
      if (e) e.stopPropagation();
      captureItem(itemObj);
      showPopover(itemObj);
    }

    el.addEventListener("click", handleCapture);
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") {
        handleCapture(e);
      }
    });

    arena.appendChild(el);
    itemElements.push(itemObj);
  });

  // Maintien du popover si la souris entre dessus
  popover.addEventListener("mouseenter", () => {
    cancelHidePopover();
  });
  popover.addEventListener("mouseleave", () => {
    scheduleHidePopover();
  });

  // Fermeture du popover au tap/clic en dehors
  document.addEventListener("pointerdown", (e) => {
    if (!popover.contains(e.target) && !arena.contains(e.target)) {
      popover.classList.remove("is-visible");
    }
  });

  arena.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".sh-item") && !popover.contains(e.target)) {
      popover.classList.remove("is-visible");
    }
  });

  // Gestion du Popover
  let hidePopoverTimer = null;

  function showPopover(itemObj) {
    cancelHidePopover();
    const data = itemObj.data;

    // Remplissage du contenu
    document.getElementById("shPopoverCategoryText").textContent = data.category;
    document.getElementById("shPopoverTimingText").textContent = data.timing;
    document.getElementById("shPopoverIcon").innerHTML = `<img src="${data.icon}" alt="${escapeHtml(data.name)}" class="sh-popover-img" />`;
    document.getElementById("shPopoverTitle").textContent = data.name;
    document.getElementById("shPopoverRole").textContent = data.role;

    const expList = document.getElementById("shPopoverExpList");
    expList.innerHTML = "";
    data.experiences.forEach((exp) => {
      const expDiv = document.createElement("div");
      expDiv.className = "sh-popover-exp-item";
      expDiv.innerHTML = `
        <span class="sh-exp-company">${escapeHtml(exp.company)}</span>
        <span class="sh-exp-metric">${escapeHtml(exp.metric)}</span>
      `;
      expList.appendChild(expDiv);
    });

    const linkEl = document.getElementById("shPopoverLink");
    linkEl.href = data.link;

    // Calcul de position intelligente (dynamique et clampée pour éviter tout rognage)
    updateArenaDimensions();

    // Rendre mesurable pour obtenir la hauteur réelle exacte
    popover.style.visibility = "hidden";
    popover.classList.add("is-visible");
    const popoverWidth = Math.min(320, arenaWidth - 20);
    const popoverHeight = popover.offsetHeight || 270;
    popover.style.visibility = "";

    // Position horizontale : à droite si l'espace suffit, sinon à gauche
    let posX = itemObj.x + ITEM_SIZE + 14;
    if (posX + popoverWidth > arenaWidth - 10) {
      posX = itemObj.x - popoverWidth - 14;
    }
    if (posX < 10) posX = 10;

    // Position verticale : centrée sur l'élément, et clampée pour ne JAMAIS être tronquée en bas
    let posY = itemObj.y + (ITEM_SIZE / 2) - (popoverHeight / 2);
    const maxPosY = arenaHeight - popoverHeight - 10;
    if (posY > maxPosY) {
      posY = maxPosY;
    }
    if (posY < 10) {
      posY = 10;
    }

    popover.style.left = `${Math.round(posX)}px`;
    popover.style.top = `${Math.round(posY)}px`;
    popover.classList.add("is-visible");
  }

  function scheduleHidePopover() {
    cancelHidePopover();
    hidePopoverTimer = setTimeout(() => {
      popover.classList.remove("is-visible");
    }, 220);
  }

  function cancelHidePopover() {
    if (hidePopoverTimer) {
      clearTimeout(hidePopoverTimer);
      hidePopoverTimer = null;
    }
  }

  // Capture d'un élément (Arrête le mouvement, grise et ajoute le check vert)
  function captureItem(itemObj) {
    if (!itemObj.isCaptured) {
      itemObj.isCaptured = true;
      // Stoppe définitivement le mouvement de cette stack
      itemObj.vx = 0;
      itemObj.vy = 0;
      itemObj.el.classList.add("is-captured");

      // Effet squash bref
      itemObj.el.classList.add("is-squashing");
      setTimeout(() => {
        itemObj.el.classList.remove("is-squashing");
      }, 350);

      // Son de validation
      playPopSound();

      // Mise à jour du score
      const capturedCount = itemElements.filter((i) => i.isCaptured).length;
      if (scoreCurrentEl) {
        scoreCurrentEl.textContent = String(capturedCount);
      }

      // Si tout est capturé : félicitations !
      if (capturedCount === STACKS.length) {
        if (typeof showToast === "function") {
          showToast("🏆 Impressionnant ! Vous avez exploré toutes les stacks techniques d'Anass !");
        }
      }
    }
  }

  // Réinitialisation de l'arène
  resetBtn.addEventListener("click", () => {
    popover.classList.remove("is-visible");
    if (scoreCurrentEl) {
      scoreCurrentEl.textContent = "0";
    }
    itemElements.forEach((item) => {
      item.isCaptured = false;
      item.isHovered = false;
      item.el.classList.remove("is-captured", "is-hovered", "is-squashing");

      // Nouvel emplacement aléatoire
      item.x = Math.max(10, Math.min(arenaWidth - ITEM_SIZE - 10, Math.random() * (arenaWidth - ITEM_SIZE)));
      item.y = Math.max(10, Math.min(arenaHeight - ITEM_SIZE - 10, Math.random() * (arenaHeight - ITEM_SIZE)));
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.35 + Math.random() * 0.45;
      item.vx = Math.cos(angle) * speed;
      item.vy = Math.sin(angle) * speed;
      item.el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0)`;
    });
    scoreCurrentEl.textContent = "0";
    if (typeof showToast === "function") {
      showToast("Arène réinitialisée. Prêt pour la chasse aux stacks !");
    }
  });

  // Boucle d'animation fluide en requestAnimationFrame
  let isRunning = true;
  function animate() {
    if (!isRunning) return;

    for (let i = 0; i < itemElements.length; i++) {
      const item = itemElements[i];

      // Si l'élément est capturé ou survolé, il est COMPLÈTEMENT FIGÉ (ne bouge plus)
      if (item.isCaptured || item.isHovered) continue;

      item.x += item.vx;
      item.y += item.vy;

      // Rebond sur les bords
      const maxX = arenaWidth - ITEM_SIZE;
      const maxY = arenaHeight - ITEM_SIZE;

      if (item.x <= 0) {
        item.x = 0;
        item.vx = Math.abs(item.vx);
      } else if (item.x >= maxX) {
        item.x = maxX;
        item.vx = -Math.abs(item.vx);
      }

      if (item.y <= 0) {
        item.y = 0;
        item.vy = Math.abs(item.vy);
      } else if (item.y >= maxY) {
        item.y = maxY;
        item.vy = -Math.abs(item.vy);
      }

      item.el.style.transform = `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0)`;
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

/**
 * =========================================================================
 * Dropdown de téléchargement du CV en Français et Anglais
 * =========================================================================
 */
function initCvDropdown() {
  const wrapper = document.getElementById("cvDropdownWrapper");
  const btn = document.getElementById("cvDropdownBtn");
  const popover = document.getElementById("cvMenuPopover");
  if (!wrapper || !btn || !popover) return;

  // Clic sur le bouton principal : toggle du menu
  btn.addEventListener("click", (e) => {
    // Si l'utilisateur clique directement sur un badge de langue (FR ou EN)
    const langBadge = e.target.closest("[data-dl-lang]");
    if (langBadge) {
      e.stopPropagation();
      const lang = langBadge.getAttribute("data-dl-lang");
      const file = lang === "en" ? "RESUME_ANASS_ASRIR.pdf" : "CV_ANASS_ASRIR.pdf";
      const filename = lang === "en" ? "RESUME_ANASS_ASRIR.pdf" : "CV_ANASS_ASRIR.pdf";
      const a = document.createElement("a");
      a.href = file;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (typeof showToast === "function") {
        showToast(lang === "en" ? "✓ English Resume download started!" : "✓ Téléchargement du CV en Français lancé !");
      }
      return;
    }

    const isOpen = popover.classList.contains("is-open");
    if (isOpen) {
      popover.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    } else {
      popover.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }
  });

  // Fermer au clic extérieur
  document.addEventListener("click", (e) => {
    if (!wrapper.contains(e.target)) {
      popover.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }
  });

  // Fermer avec Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popover.classList.contains("is-open")) {
      popover.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * =========================================================================
 * Parcours Temporel Interactif (Time Travel Timeline)
 * Permet de voyager à travers les années du parcours avec une ligne laser
 * réactive au scroll, des puces interactives et des animations de focus.
 * =========================================================================
 */
function initInteractiveTimeline() {
  const wrap = document.getElementById("timelineWrap");
  if (!wrap) return;

  const items = Array.from(wrap.querySelectorAll(".timeline-item"));
  const interactiveTriggers = wrap.querySelectorAll(".timeline-year-chip, .stepper-node");

  if (!items.length) return;

  // 1. Navigation directe par clic sur les puces d'années ou nœuds stepper
  interactiveTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute("data-target");
      if (!targetId) return;

      const targetCard = document.getElementById(targetId);
      if (targetCard) {
        // Défilement fluide centré
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });

        // Animation de mise en avant (spotlight)
        items.forEach((item) => item.classList.remove("is-spotlighted"));
        const parentItem = targetCard.closest(".timeline-item");
        if (parentItem) {
          parentItem.classList.add("is-spotlighted");
          setTimeout(() => {
            parentItem.classList.remove("is-spotlighted");
          }, 2200);
        }
      }
    });
  });

  // 2. Synchronisation de la carte active selon la lecture au scroll
  let ticking = false;

  function updateTimelineProgress() {
    const windowH = window.innerHeight;
    const focalY = windowH * 0.42;

    // Détermination de la carte en cours de lecture
    let activeItem = items[0]; // Par défaut, 2026 (Anatec / WeSave)

    items.forEach((item) => {
      const card = item.querySelector(".timeline-card");
      if (!card) return;

      const cardRect = card.getBoundingClientRect();
      // Si la ligne focale se situe sur cette carte
      if (cardRect.top <= focalY && cardRect.bottom >= focalY - 40) {
        activeItem = item;
      }
    });

    // Harmonisation : seule la carte active (en cours de lecture) a le halo
    items.forEach((item) => {
      if (item === activeItem) {
        item.classList.add("is-active");
      } else {
        item.classList.remove("is-active");
      }
    });

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateTimelineProgress);
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "resize",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateTimelineProgress);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Exécution initiale au chargement
  updateTimelineProgress();
}

/**
 * =========================================================================
 * Espace Formations & YouTube Playlist Studio
 * - Navigation entre Vue Catalogue et Vue Playlist du Cours
 * - Lecteur principal 16:9 avec chargement dynamique de la vidéo sélectionnée
 * - File d'attente de vidéos avec vraies miniatures YouTube
 * - Support des URL Hash & Paramètres (ex: #framework-tests-automatises&v=2)
 * =========================================================================
 */
function initFormationsPage() {
  const catalogView = document.getElementById("formationsCatalogView");
  const courseView = document.getElementById("coursePlaylistView");
  if (!catalogView || !courseView) return;

  const PLAYLIST_VIDEOS = window.PORTFOLIO_DATA.playlist;

  let currentVideoIndex = 0;

  // DOM elements
  const iframePlayer = document.getElementById("mainPlaylistPlayer");
  const modulePill = document.getElementById("activeVideoModulePill");
  const durationEl = document.getElementById("activeVideoDuration");
  const titleEl = document.getElementById("activeVideoTitle");
  const descEl = document.getElementById("activeVideoDesc");
  const prevBtn = document.getElementById("prevVideoBtn");
  const nextBtn = document.getElementById("nextVideoBtn");
  const ytExtLink = document.getElementById("activeVideoYtLink");
  const queueList = document.getElementById("playlistQueueList");
  const queueCounter = document.getElementById("queueVideoCounter");
  const navTrail = document.getElementById("formationsNavTrail");
  const btnBackToCatalog = document.getElementById("btnBackToCatalog");
  const btnCourseBackTop = document.getElementById("btnCourseBackTop");
  const openCourseBtns = document.querySelectorAll("[data-open-course]");

  function renderQueue() {
    if (!queueList) return;
    if (queueCounter) queueCounter.textContent = `${PLAYLIST_VIDEOS.length} Modules • +${window.PORTFOLIO_DATA.playlistTotal} au total`;

    queueList.innerHTML = PLAYLIST_VIDEOS.map((item, idx) => {
      const isActive = idx === currentVideoIndex;
      return `
        <div class="yt-queue-item ${isActive ? "is-active" : ""}" data-video-index="${idx}" role="button" tabindex="0">
          <div class="yt-queue-thumb-wrap">
            <img src="https://img.youtube.com/vi/${item.id}/mqdefault.jpg" alt="${item.title}" class="yt-queue-thumb-img" loading="lazy" />
            <span class="yt-queue-duration">${item.duration}</span>
            <div class="yt-queue-thumb-play" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>
          <div class="yt-queue-info">
            <div class="yt-queue-meta-row">
              <span class="yt-queue-idx">${isActive ? "▶ EN LECTURE" : `MODULE ${item.num}`}</span>
            </div>
            <h4 class="yt-queue-title">${item.shortTitle}</h4>
          </div>
        </div>
      `;
    }).join("");

    queueList.querySelectorAll(".yt-queue-item").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = parseInt(el.getAttribute("data-video-index"), 10);
        selectVideo(idx, true);
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const idx = parseInt(el.getAttribute("data-video-index"), 10);
          selectVideo(idx, true);
        }
      });
    });
  }

  function selectVideo(index, autoPlay = false) {
    if (index < 0 || index >= PLAYLIST_VIDEOS.length) return;
    currentVideoIndex = index;
    const video = PLAYLIST_VIDEOS[index];

    // Mettre à jour l'iframe
    if (iframePlayer) {
      const playParam = autoPlay ? "1" : "0";
      iframePlayer.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=${playParam}&rel=0&list=PL4BtVtsdnzadpYqpzXNrArRKXiG1MI6nH&index=${index + 1}`;
    }

    // Mettre à jour les informations
    if (modulePill) modulePill.textContent = `MODULE ${video.num} / 16`;
    if (durationEl) durationEl.textContent = `⏱ ${video.duration}`;
    if (titleEl) titleEl.textContent = video.title;
    if (descEl) descEl.textContent = video.description;
    if (ytExtLink) {
      ytExtLink.href = `https://www.youtube.com/watch?v=${video.id}&list=PL4BtVtsdnzadpYqpzXNrArRKXiG1MI6nH&index=${index + 1}`;
    }

    // Mettre à jour les boutons Précédent / Suivant
    if (prevBtn) {
      prevBtn.disabled = index === 0;
      prevBtn.style.opacity = index === 0 ? "0.4" : "1";
      prevBtn.style.cursor = index === 0 ? "not-allowed" : "pointer";
    }
    if (nextBtn) {
      nextBtn.disabled = index === PLAYLIST_VIDEOS.length - 1;
      nextBtn.style.opacity = index === PLAYLIST_VIDEOS.length - 1 ? "0.4" : "1";
      nextBtn.style.cursor = index === PLAYLIST_VIDEOS.length - 1 ? "not-allowed" : "pointer";
    }

    // Mettre à jour la file d'attente
    renderQueue();

    // Mettre à jour le hash d'URL
    history.replaceState(null, "", `#framework-tests-automatises&v=${index + 1}`);

    // Si sur mobile ou petit écran, faire défiler doucement vers le lecteur
    if (window.innerWidth <= 960 && autoPlay) {
      const stage = document.querySelector(".yt-stage-player-container");
      if (stage) stage.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function showCatalog() {
    catalogView.style.display = "block";
    courseView.style.display = "none";
    if (navTrail) navTrail.style.display = "none";
    if (iframePlayer) iframePlayer.src = ""; // Stop la lecture
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.pushState(null, "", window.location.pathname);
  }

  function showCourse(videoIdx = 0, autoPlay = false) {
    catalogView.style.display = "none";
    courseView.style.display = "block";
    if (navTrail) navTrail.style.display = "inline-flex";
    selectVideo(videoIdx, autoPlay);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Événements boutons
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentVideoIndex > 0) selectVideo(currentVideoIndex - 1, true);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentVideoIndex < PLAYLIST_VIDEOS.length - 1) selectVideo(currentVideoIndex + 1, true);
    });
  }
  if (btnBackToCatalog) {
    btnBackToCatalog.addEventListener("click", (e) => {
      e.preventDefault();
      showCatalog();
    });
  }
  if (btnCourseBackTop) {
    btnCourseBackTop.addEventListener("click", (e) => {
      e.preventDefault();
      showCatalog();
    });
  }
  openCourseBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      showCourse(0, false);
    });
  });

  // Détection du hash / paramètre d'URL au chargement
  const hash = window.location.hash;
  const urlParams = new URLSearchParams(window.location.search);
  const courseParam = urlParams.get("course");

  if (hash.includes("framework-tests-automatises") || courseParam === "framework-tests-automatises") {
    let videoIndex = 0;
    const vMatch = hash.match(/v=(\d+)/);
    if (vMatch && vMatch[1]) {
      videoIndex = Math.max(0, Math.min(PLAYLIST_VIDEOS.length - 1, parseInt(vMatch[1], 10) - 1));
    }
    showCourse(videoIndex, false);
  } else {
    showCatalog();
  }
}



