import {
  BENEFITS_BY_PLAN,
  PLANOS,
  formatCurrencyFromCents,
} from "./data.js";
import {
  AVISOS_PLANO,
  getComboLabel,
} from "./calculo.js";

const payload = readPayload();

const els = {
  seller: document.querySelector("#quote-seller"),
  whatsapp: document.querySelector("#quote-whatsapp"),
  client: document.querySelector("#quote-client"),
  plan: document.querySelector("#quote-plan"),
  range: document.querySelector("#quote-range"),
  condition: document.querySelector("#quote-condition"),
  average: document.querySelector("#quote-average"),
  date: document.querySelector("#quote-date"),
  prices: document.querySelector("#quote-prices"),
  benefits: document.querySelector("#quote-benefits"),
  notice: document.querySelector("#quote-notice"),
  print: document.querySelector("#print-quote"),
  back: document.querySelector("#back-builder"),
};

function readPayload() {
  try {
    return JSON.parse(sessionStorage.getItem("pagliaroQuote"));
  } catch {
    return null;
  }
}

function renderMissingState() {
  document.querySelector("#proposal").innerHTML = `
    <section class="proposal-body">
      <div class="notice-box">
        Nenhum orçamento foi encontrado. Volte ao gerador e crie uma proposta.
      </div>
    </section>
  `;
}

function renderQuote() {
  if (!payload) {
    renderMissingState();
    return;
  }

  const plano = PLANOS[payload.plano];
  const result = payload.result;
  const date = new Intl.DateTimeFormat("pt-BR").format(new Date(payload.createdAt));

  els.seller.textContent = payload.sellerName;
  els.whatsapp.textContent = payload.sellerWhatsapp || "Não informado";
  els.client.textContent = payload.clientName;
  els.plan.textContent = `${plano.label} (${plano.code})`;
  els.range.textContent = result.faixaFamiliarFinal;
  els.condition.textContent = formatCurrencyFromCents(result.valorSelecionadoCents);
  els.average.textContent = result.mediaFamiliarFinal.toFixed(2).replace(".", ",");
  els.date.textContent = date;
  els.notice.textContent = `* ${AVISOS_PLANO[payload.plano]}`;

  els.prices.innerHTML = result.combos.map((combo) => `
    <tr>
      <td>${getComboLabel(combo.opcionais)}</td>
      <td>${formatCurrencyFromCents(combo.totalCents)}</td>
    </tr>
  `).join("");

  els.benefits.innerHTML = BENEFITS_BY_PLAN[payload.plano].map((benefit) => `
    <li>${benefit}</li>
  `).join("");
}

els.print.addEventListener("click", () => window.print());
els.back.addEventListener("click", () => {
  window.location.href = "index.html";
});

renderQuote();
