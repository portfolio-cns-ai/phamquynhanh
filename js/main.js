const caseIndex = document.querySelector("[data-case-index]");
const briefList = document.querySelector("[data-brief-list]");
const outcomeList = document.querySelector("[data-outcomes]");
const modal = document.querySelector("[data-brief-modal]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalSubtitle = document.querySelector("[data-modal-subtitle]");
const modalSource = document.querySelector("[data-modal-source]");
const modalContent = document.querySelector("[data-modal-content]");
const modalFrame = document.querySelector("[data-modal-frame]");
const modalPdfLink = document.querySelector("[data-modal-pdf]");
const modalClose = document.querySelector("[data-modal-close]");

function renderIndex() {
  dossier.briefs.forEach((brief) => {
    const item = document.createElement("li");
    item.className = brief.emphasis ? "is-emphasis" : "";
    item.innerHTML = `
      <a href="#case-${brief.code}">
        <span>Hồ sơ ${brief.code}</span>
        <strong>${brief.shortTitle}</strong>
      </a>
    `;
    caseIndex.appendChild(item);
  });
}

function renderBriefs() {
  dossier.briefs.forEach((brief) => {
    const article = document.createElement("article");
    article.className = `brief-row${brief.emphasis ? " brief-row-emphasis" : ""}`;
    article.id = `case-${brief.code}`;

    const tags = brief.tags.map((tag) => `<span>${tag}</span>`).join("");
    article.innerHTML = `
      <div class="case-stamp">
        <span>Hồ sơ</span>
        <strong>${brief.code}</strong>
      </div>
      <div class="brief-copy">
        <p>${brief.focus}</p>
        <h3>${brief.title}</h3>
        <p class="brief-excerpt">${brief.excerpt}</p>
        <div class="brief-tags">${tags}</div>
      </div>
      <div class="brief-actions">
        <button class="button button-primary" type="button" data-open-brief="${brief.code}">Xem chi tiết</button>
        <a class="button button-secondary" href="${brief.pdf}" target="_blank" rel="noopener">Mở PDF</a>
      </div>
    `;
    briefList.appendChild(article);
  });
}

function renderOutcomes() {
  dossier.outcomes.forEach((outcome, index) => {
    const item = document.createElement("article");
    item.className = "outcome-item";
    item.innerHTML = `
      <span>${String(index + 1).padStart(2, "0")}</span>
      <h3>${outcome.title}</h3>
      <p>${outcome.text}</p>
    `;
    outcomeList.appendChild(item);
  });
}

function openBrief(code) {
  const brief = dossier.briefs.find((item) => item.code === code);
  if (!brief) return;

  modalTitle.textContent = `Hồ sơ ${brief.code}: ${brief.title}`;
  modalSubtitle.textContent = `${brief.focus} / ${dossier.student.field}`;
  modalSource.textContent = brief.sourceFile;
  modalFrame.src = brief.pdf;
  modalPdfLink.href = brief.pdf;
  modalContent.replaceChildren();

  Object.entries(brief.sections).forEach(([heading, body]) => {
    const section = document.createElement("section");
    section.className = "memo-section";
    section.innerHTML = `<h3>${heading}</h3><p>${body}</p>`;
    modalContent.appendChild(section);
  });

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

function closeBrief() {
  modalFrame.removeAttribute("src");
  if (typeof modal.close === "function") {
    modal.close();
  } else {
    modal.removeAttribute("open");
  }
}

renderIndex();
renderBriefs();
renderOutcomes();

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-brief]");
  if (trigger) {
    openBrief(trigger.dataset.openBrief);
    return;
  }

  const anchor = event.target.closest("a[href^='#']");
  if (!anchor) return;

  const target = document.querySelector(anchor.getAttribute("href"));
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
});

modalClose.addEventListener("click", closeBrief);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeBrief();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.open) closeBrief();
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll("[data-reveal]").forEach((item) => observer.observe(item));
} else {
  document.querySelectorAll("[data-reveal]").forEach((item) => item.classList.add("is-visible"));
}
