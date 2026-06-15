import {
  BENEFITS_BY_PLAN,
  OPCIONAIS_VARIAVEIS,
  PLANOS,
  formatCurrencyFromCents,
} from "./data.js";
import {
  AVISOS_PLANO,
  FATORES_MORTALIDADE_FAIXA_ETARIA,
  PESOS_FAIXA_ETARIA,
  PESOS_TECNICOS_FAIXA_ETARIA,
  TIPOS_FAMILIAR,
  calcularOrcamento,
  calcularFaixaFamiliar,
  classificarParticipantes,
  getFaixaEtariaPorIdade,
  getComboLabel,
  getTiposFamiliaresPorPlano,
} from "./calculo.js";

const PET_OPTIONAL_ID = "pet700";
const DEFAULT_AGES = [30, 30];
const PETS_INCLUSOS_POR_PLANO = {
  plano3600: 0,
  plano6000: 1,
  plano8000: 2,
  plano10000: 2,
};

let state = {
  sellerName: "",
  sellerWhatsapp: "",
  clientName: "",
  plano: "plano6000",
  selectedPriceCents: null,
  currentResult: null,
  allAges: DEFAULT_AGES.map(createAgeEntry),
  petQuantity: 0,
};

const els = {
  sellerName: document.querySelector("#seller-name"),
  sellerWhatsapp: document.querySelector("#seller-whatsapp"),
  clientName: document.querySelector("#client-name"),
  planOptions: document.querySelector("#plan-options"),
  selectedPlanInfo: document.querySelector("#selected-plan-info"),
  planNote: document.querySelector("#plan-note"),
  allAges: document.querySelector("#all-ages"),
  addAge: document.querySelector("#add-age"),
  coreAssignment: document.querySelector("#core-assignment"),
  coreCapacity: document.querySelector("#core-capacity"),
  familyRiskRange: document.querySelector("#family-risk-range"),
  priceHint: document.querySelector("#price-hint"),
  priceMin: document.querySelector("#price-min"),
  priceCurrent: document.querySelector("#price-current"),
  priceMax: document.querySelector("#price-max"),
  priceOptions: document.querySelector("#price-options"),
  openPriceDetails: document.querySelector("#open-price-details"),
  closePriceDetails: document.querySelector("#close-price-details"),
  priceDetailsModal: document.querySelector("#price-details-modal"),
  priceDetailsContent: document.querySelector("#price-details-content"),
  openPlanDetails: document.querySelector("#open-plan-details"),
  closePlanDetails: document.querySelector("#close-plan-details"),
  planDetailsModal: document.querySelector("#plan-details-modal"),
  planDetailsContent: document.querySelector("#plan-details-content"),
  optionalOptions: document.querySelector("#optional-options"),
  petIncludedNote: document.querySelector("#pet-included-note"),
  summaryMainTotal: document.querySelector("#summary-main-total"),
  summaryCaption: document.querySelector("#summary-caption"),
  summaryRange: document.querySelector("#summary-range"),
  summaryAverage: document.querySelector("#summary-average"),
  summaryCondition: document.querySelector("#summary-condition"),
  summaryCore: document.querySelector("#summary-core"),
  comboList: document.querySelector("#combo-list"),
  generateQuote: document.querySelector("#generate-quote"),
};

function createAgeEntry(idade = 18) {
  return {
    id: crypto.randomUUID(),
    idade,
    tipo: "filhoSolteiro",
  };
}

function getAdults() {
  return state.allAges.filter((entry) => Number(entry.idade) >= 18);
}

function getClassifiedEntries() {
  return classificarParticipantes(state.plano, getAdults());
}

function getIncludedEntries() {
  return getClassifiedEntries().filter((entry) => entry.incluso);
}

function getLooseEntries() {
  return getClassifiedEntries().filter((entry) => !entry.incluso);
}

function toBeneficiaries(entries) {
  return entries.map((entry) => ({ idade: Number(entry.idade) }));
}

function normalizeParticipantTypes() {
  const tiposPermitidos = getTiposFamiliaresPorPlano(state.plano);

  state.allAges = state.allAges.map((entry) => ({
    ...entry,
    tipo: tiposPermitidos.includes(entry.tipo) ? entry.tipo : "adicionalAvulso",
  }));
}

function renderPlans() {
  els.planOptions.innerHTML = Object.entries(PLANOS).map(([id, plano]) => `
    <label class="plan-tile plan-tile-compact">
      <input type="radio" name="plano" value="${id}" ${state.plano === id ? "checked" : ""}>
      <span class="plan-name">${plano.label}</span>
    </label>
  `).join("");

  els.selectedPlanInfo.innerHTML = renderSelectedPlanSummary(state.plano);
  els.planNote.textContent = `* ${AVISOS_PLANO[state.plano]}`;
}

function renderSelectedPlanSummary(planId) {
  const petsInclusos = PETS_INCLUSOS_POR_PLANO[planId];
  const beneficios = BENEFITS_BY_PLAN[planId];

  return `
    <div class="selected-plan-details">
      <div class="selected-plan-facts">
        <div>
          <small>Núcleo familiar</small>
          <p>${AVISOS_PLANO[planId]}</p>
        </div>
        <div>
          <small>Pet incluso</small>
          <p>${petsInclusos} ${petsInclusos === 1 ? "pet" : "pets"} no plano</p>
        </div>
      </div>
      <div>
        <small>Benefícios inclusos</small>
        <ul>
          ${beneficios.map((beneficio) => `<li>${beneficio}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

function renderPlanDetails() {
  els.planDetailsContent.innerHTML = `
    <p class="helper">Resumo rápido para consulta durante a venda. A proposta final mostra os benefícios do plano escolhido.</p>
    <div class="plan-help-grid">
      ${Object.entries(PLANOS).map(([id, plano]) => {
        const petsInclusos = PETS_INCLUSOS_POR_PLANO[id];
        const beneficios = BENEFITS_BY_PLAN[id];

        return `
          <article class="plan-help-card ${state.plano === id ? "selected" : ""}">
            <div class="plan-help-head">
              <div>
                <span>${plano.code}</span>
                <h3>${plano.label}</h3>
              </div>
              <strong>${petsInclusos} ${petsInclusos === 1 ? "pet" : "pets"}</strong>
            </div>
            <div class="plan-help-note">
              <span>Núcleo familiar</span>
              <p>${AVISOS_PLANO[id]}</p>
            </div>
            <div class="plan-help-note">
              <span>Benefícios inclusos</span>
              <ul>
                ${beneficios.map((beneficio) => `<li>${beneficio}</li>`).join("")}
              </ul>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderAges() {
  const classifiedById = new Map(getClassifiedEntries().map((entry) => [entry.id, entry]));
  const allowedTypes = getTiposFamiliaresPorPlano(state.plano);

  els.allAges.innerHTML = state.allAges.map((entry, index) => {
    const ignored = Number(entry.idade) < 18;
    const classified = classifiedById.get(entry.id);
    const status = ignored ? "Ignorado" : classified?.motivo || "Avulso";

    return `
      <div class="age-row age-row-wide" data-age-id="${entry.id}">
        <span>${index + 1}</span>
        <input type="number" min="0" max="120" value="${entry.idade}" data-age-input="${entry.id}" aria-label="Idade do participante ${index + 1}">
        <select data-type-select="${entry.id}" aria-label="Tipo de familiar">
          ${allowedTypes.map((tipo) => `
            <option value="${tipo}" ${entry.tipo === tipo ? "selected" : ""}>${TIPOS_FAMILIAR[tipo].label}</option>
          `).join("")}
        </select>
        <strong>${status}</strong>
        <button type="button" class="icon-button" data-remove-age="${entry.id}" aria-label="Remover idade">x</button>
      </div>
    `;
  }).join("");
}

function renderIncludedAssignment() {
  const adults = getClassifiedEntries();
  const includedCount = adults.filter((entry) => entry.incluso).length;
  const includedBeneficiaries = toBeneficiaries(adults.filter((entry) => entry.incluso));

  els.coreCapacity.textContent = `${includedCount} inclusos`;
  try {
    const technicalRange = calcularFaixaFamiliar(includedBeneficiaries, "tecnico");
    els.familyRiskRange.textContent = `Faixa técnica da família: ${technicalRange.faixa} · média ${technicalRange.media
      .toFixed(2)
      .replace(".", ",")}`;
  } catch {
    els.familyRiskRange.textContent = "Faixa técnica da família: -";
  }

  els.coreAssignment.innerHTML = adults.length
    ? adults.map((entry) => `
      <div class="core-chip ${entry.incluso ? "active" : ""}">
        <span>${entry.idade} anos</span>
        <small>${entry.label}</small>
        <strong>${entry.motivo}</strong>
      </div>
    `).join("")
    : `<p class="helper">Nenhum adulto informado ainda.</p>`;
}

function getSelectedOptionalObjects() {
  if (state.petQuantity <= 0) return [];

  const opcional = OPCIONAIS_VARIAVEIS[PET_OPTIONAL_ID];

  return [{
    id: PET_OPTIONAL_ID,
    label: state.petQuantity === 1 ? "+1 Pet adicional" : `+${state.petQuantity} Pets adicionais`,
    quantity: state.petQuantity,
    unitLabel: opcional.unitLabel,
    unitPriceCents: opcional.unitPriceCents,
    totalCents: opcional.unitPriceCents * state.petQuantity,
  }];
}

function calculateQuote() {
  return calcularOrcamento({
    plano: state.plano,
    nucleoPrincipal: toBeneficiaries(getIncludedEntries()),
    adicionaisAvulsos: toBeneficiaries(getLooseEntries()),
    opcionais: getSelectedOptionalObjects(),
    valorSelecionadoCents: state.selectedPriceCents,
  });
}

function getFixedPriceOptions(result) {
  const min = result.valorMinimoCents;
  const max = result.valorMaximoCents;
  const diff = max - min;

  return [
    { label: "Opção 1", description: "Máximo", valueCents: max },
    { label: "Opção 2", description: "75% da faixa", valueCents: Math.round(min + diff * 0.75) },
    { label: "Opção 3", description: "Metade da faixa", valueCents: Math.round(min + diff * 0.5) },
    { label: "Opção 4", description: "25% da faixa", valueCents: Math.round(min + diff * 0.25) },
    { label: "Opção 5", description: "Mínimo autorizado", valueCents: min },
  ];
}

function renderPriceOptions(result) {
  const options = getFixedPriceOptions(result);

  els.priceMin.textContent = formatCurrencyFromCents(result.valorMinimoCents);
  els.priceCurrent.textContent = formatCurrencyFromCents(result.valorSelecionadoCents);
  els.priceMax.textContent = formatCurrencyFromCents(result.valorMaximoCents);
  els.priceHint.textContent = result.semDesconto || result.valorMinimoCents === result.valorMaximoCents
    ? "Preço comercial e técnico convergiram. Não há desconto autorizado."
    : "Escolha uma das cinco opções autorizadas.";
  els.priceOptions.innerHTML = options.map((option, index) => {
    const checked = option.valueCents === result.valorSelecionadoCents;

    return `
      <label class="price-option ${checked ? "selected" : ""}">
        <input
          type="radio"
          name="price-option"
          value="${option.valueCents}"
          ${checked ? "checked" : ""}
          aria-label="${option.label} ${formatCurrencyFromCents(option.valueCents)}"
        >
        <span>${option.label}</span>
        <strong>${formatCurrencyFromCents(option.valueCents)}</strong>
        <small>${option.description}</small>
      </label>
    `;
  }).join("");
}

function formatDecimal(value, digits = 2) {
  return Number(value).toFixed(digits).replace(".", ",");
}

function formatWeight(value) {
  return Number(value)
    .toFixed(value >= 1 ? 0 : 4)
    .replace(".", ",");
}

function formatPercent(value) {
  return `${formatDecimal(value * 100, 0)}%`;
}

function getPlanRestrictionText(plano) {
  if (plano === "plano10000") return "Premium usa apenas as tabelas 40% e 50%.";
  return "Tabelas comerciais disponíveis: 40%, 50% e 60%.";
}

function renderCalculationPeople() {
  const adults = getClassifiedEntries();
  const minors = state.allAges.filter((entry) => Number(entry.idade) < 18);
  const cards = [
    ...adults.map((entry) => `
      <div class="calc-person ${entry.incluso ? "included" : "loose"}">
        <strong>${entry.idade} anos</strong>
        <span>${entry.label}</span>
        <small>${entry.motivo}</small>
      </div>
    `),
    ...minors.map((entry) => `
      <div class="calc-person ignored">
        <strong>${entry.idade} anos</strong>
        <span>Menor de 18</span>
        <small>Ignorado na média</small>
      </div>
    `),
  ];

  return cards.length
    ? cards.join("")
    : `<p class="helper">Nenhum participante informado.</p>`;
}

function getWeightRows() {
  return getClassifiedEntries().map((entry) => {
    const faixa = getFaixaEtariaPorIdade(Number(entry.idade));
    const populacao = PESOS_FAIXA_ETARIA[faixa];
    const mortalidade = FATORES_MORTALIDADE_FAIXA_ETARIA[faixa];
    const pesoTecnico = PESOS_TECNICOS_FAIXA_ETARIA[faixa];

    return {
      ...entry,
      faixa,
      populacao,
      mortalidade,
      pesoTecnico,
      idadePopulacao: Number(entry.idade) * populacao,
      idadeTecnico: Number(entry.idade) * pesoTecnico,
    };
  });
}

function renderWeightBreakdown(result) {
  const rows = getWeightRows();
  const totalPopulacao = rows.reduce((total, row) => total + row.populacao, 0);
  const totalIdadePopulacao = rows.reduce((total, row) => total + row.idadePopulacao, 0);
  const totalTecnico = rows.reduce((total, row) => total + row.pesoTecnico, 0);
  const totalIdadeTecnico = rows.reduce((total, row) => total + row.idadeTecnico, 0);
  const mediaComercial = totalPopulacao ? totalIdadePopulacao / totalPopulacao : 0;
  const mediaTecnica = totalTecnico ? totalIdadeTecnico / totalTecnico : 0;

  return `
    <div class="calc-summary-grid">
      <div>
        <span>Modelo comercial</span>
        <strong>${formatDecimal(mediaComercial)} anos</strong>
        <small>Peso = população · faixa ${result.negociacao.comercial.faixaFamiliarFinal}</small>
      </div>
      <div>
        <span>Modelo técnico</span>
        <strong>${formatDecimal(mediaTecnica)} anos</strong>
        <small>Peso = população × mortalidade · faixa ${result.negociacao.tecnico.faixaFamiliarFinal}</small>
      </div>
    </div>
    <div class="calc-formula">
      <strong>Fórmulas da média</strong>
      <span>Comercial: soma(idade × população) ÷ soma(população)</span>
      <span>Técnico: soma(idade × pop × mortalidade) ÷ soma(pop × mortalidade)</span>
    </div>
    <div class="table-wrap">
      <table class="detail-table calc-weight-table">
        <thead>
          <tr>
            <th>Participante</th>
            <th>Faixa</th>
            <th>População</th>
            <th>Mortalidade</th>
            <th>Pop × Mort</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((row) => `
            <tr>
              <td data-label="Participante">
                <span>
                  ${row.idade} anos
                  <small>${row.label} · ${row.motivo}</small>
                </span>
              </td>
              <td data-label="Faixa"><span>${row.faixa}</span></td>
              <td data-label="População"><span>${formatWeight(row.populacao)}</span></td>
              <td data-label="Mortalidade"><span>${formatWeight(row.mortalidade)}</span></td>
              <td data-label="Pop × Mort"><span>${formatWeight(row.pesoTecnico)}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdditionalSteps(model) {
  if (!model.adicionais.length) {
    return `<li>Sem adicionais avulsos pagos. O valor final fica igual ao valor base da faixa.</li>`;
  }

  return model.adicionais.map((adicional) => {
    const idade = adicional.beneficiario.idade;

    if (adicional.mudouFaixaFamiliar) {
      return `
        <li>
          Avulso ${idade} anos elevou a família de ${adicional.faixaFamiliarAntes} para ${adicional.faixaFamiliarDepois}.
          O plano passa para ${formatCurrencyFromCents(adicional.valorBaseFaixaBeneficiarioCents)}.
        </li>
      `;
    }

    const faixaText = adicional.faixaFamiliarAntes === adicional.faixaFamiliarDepois
      ? "não mudou a faixa familiar"
      : `não elevou a faixa familiar, que foi de ${adicional.faixaFamiliarAntes} para ${adicional.faixaFamiliarDepois}`;

    return `
      <li>
        Avulso ${idade} anos ${faixaText}. Adicional de ${formatPercent(adicional.percentual)}
        sobre ${formatCurrencyFromCents(adicional.valorBaseFaixaBeneficiarioCents)}
        = ${formatCurrencyFromCents(adicional.valorAdicionalCents)}.
      </li>
    `;
  }).join("");
}

function renderModelBuild(model, label) {
  const plano = PLANOS[model.plano];
  const tetoText = model.tetoAplicado
    ? `<li>Teto aplicado: ${formatCurrencyFromCents(model.valorAntesTetoCents)} foi limitado ao preço da faixa final ${model.faixaFamiliarFinal}: ${formatCurrencyFromCents(model.valorTetoCents)}.</li>`
    : `<li>Sem teto aplicado. Valor antes do teto: ${formatCurrencyFromCents(model.valorAntesTetoCents)}.</li>`;

  return `
    <article class="calc-model-card">
      <h4>${label}</h4>
      <div class="calc-model-total">
        <span>Final ${label.toLowerCase()}</span>
        <strong>${formatCurrencyFromCents(model.valorFinalCents)}</strong>
      </div>
      <ol class="calc-steps">
        <li>
          Faixa base ${model.faixaFamiliarInicial}:
          ${plano.label} (${plano.code}) =
          ${formatCurrencyFromCents(model.valorBaseCents)}.
        </li>
        ${renderAdditionalSteps(model)}
        ${tetoText}
      </ol>
      <small>Média final ${formatDecimal(model.mediaFamiliarFinal)} · faixa final ${model.faixaFamiliarFinal}</small>
    </article>
  `;
}

function renderConditionCalculation(result, detalhe) {
  const isMinimumSource = detalhe.condicao === result.menorCondicao;
  const isMaximumSource = detalhe.condicao === result.maiorCondicao;
  const badges = [
    isMinimumSource ? "origem do mínimo" : "",
    isMaximumSource ? "origem do máximo" : "",
  ].filter(Boolean);

  return `
    <details class="calc-condition" open>
      <summary>
        <span>Tabela ${detalhe.condicao}%</span>
        <strong>${formatCurrencyFromCents(detalhe.minimoFormulaCents)}</strong>
        ${badges.map((badge) => `<small>${badge}</small>`).join("")}
      </summary>
      <div class="calc-model-grid">
        ${renderModelBuild(detalhe.comercial, "Comercial")}
        ${renderModelBuild(detalhe.tecnico, "Técnico")}
      </div>
      <div class="calc-formula">
        <strong>Mínimo desta tabela</strong>
        <span>
          (${formatCurrencyFromCents(detalhe.comercial.valorFinalCents)}
          + ${formatCurrencyFromCents(detalhe.tecnico.valorFinalCents)} × 2) ÷ 3
          = ${formatCurrencyFromCents(detalhe.minimoFormulaCents)}
        </span>
      </div>
    </details>
  `;
}

function renderNegotiationResult(result) {
  return `
    <div class="calc-summary-grid">
      <div>
        <span>Mínimo autorizado</span>
        <strong>${formatCurrencyFromCents(result.valorMinimoCents)}</strong>
        <small>Fórmula na menor tabela permitida: ${result.menorCondicao}%</small>
      </div>
      <div>
        <span>Máximo técnico</span>
        <strong>${formatCurrencyFromCents(result.valorMaximoCents)}</strong>
        <small>Técnico na maior tabela permitida: ${result.maiorCondicao}%</small>
      </div>
      <div>
        <span>Preço escolhido</span>
        <strong>${formatCurrencyFromCents(result.valorSelecionadoCents)}</strong>
        <small>Opção selecionada</small>
      </div>
    </div>
  `;
}

function renderOptionalCalculation(result) {
  const selectedOptionals = getSelectedOptionalObjects();

  if (!selectedOptionals.length) {
    return `<p class="helper">Nenhum opcional selecionado. O valor final fica somente com o plano negociado.</p>`;
  }

  return `
    <p class="helper">Pet adicional é fixo: R$ 10,00 por pet informado.</p>
    <div class="table-wrap">
      <table class="detail-table">
        <thead>
          <tr>
            <th>Opcional</th>
            <th>Quantidade</th>
            <th>Unitário</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          ${selectedOptionals.map((opcional) => `
            <tr>
              <td data-label="Opcional"><span>${opcional.label}</span></td>
              <td data-label="Quantidade"><span>${opcional.quantity}</span></td>
              <td data-label="Unitário"><span>${formatCurrencyFromCents(opcional.unitPriceCents)}</span></td>
              <td data-label="Valor"><span>${formatCurrencyFromCents(opcional.totalCents)}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    <div class="calc-combo-list">
      ${result.combos.map((combo) => `
        <div>
          <span>${getComboLabel(combo.opcionais)}</span>
          <strong>${formatCurrencyFromCents(combo.totalCents)}</strong>
        </div>
      `).join("")}
    </div>
  `;
}

function renderPriceDetails(result) {
  const plano = PLANOS[state.plano];

  els.priceDetailsContent.innerHTML = `
    <section class="calc-section">
      <span class="calc-eyebrow">Plano selecionado</span>
      <h3>${plano.label} (${plano.code})</h3>
      <p class="helper">${getPlanRestrictionText(state.plano)}</p>
    </section>

    <section class="calc-section">
      <span class="calc-eyebrow">1. Participantes</span>
      <h3>Quem entrou no cálculo</h3>
      <div class="calc-person-grid">${renderCalculationPeople()}</div>
    </section>

    <section class="calc-section">
      <span class="calc-eyebrow">2. Faixa familiar</span>
      <h3>Como a média foi encontrada</h3>
      ${renderWeightBreakdown(result)}
    </section>

    <section class="calc-section">
      <span class="calc-eyebrow">3. Tabelas de preço</span>
      <h3>Valor do plano por faixa até o final</h3>
      <p class="helper">Cada tabela calcula um preço comercial e um preço técnico. O mínimo de cada tabela usa (comercial + técnico × 2) ÷ 3.</p>
      <div class="calc-condition-list">
        ${result.detalhesPrecos.map((detalhe) => renderConditionCalculation(result, detalhe)).join("")}
      </div>
    </section>

    <section class="calc-section">
      <span class="calc-eyebrow">4. Negociação</span>
      <h3>Como nascem as opções de preço</h3>
      ${renderNegotiationResult(result)}
    </section>

    <section class="calc-section">
      <span class="calc-eyebrow">5. Final</span>
      <h3>Combinações com opcionais</h3>
      ${renderOptionalCalculation(result)}
    </section>
  `;
}

function renderOptionals() {
  const opcional = OPCIONAIS_VARIAVEIS[PET_OPTIONAL_ID];
  const totalCents = opcional.unitPriceCents * state.petQuantity;
  const petsInclusos = PETS_INCLUSOS_POR_PLANO[state.plano];
  const plano = PLANOS[state.plano].label;

  els.optionalOptions.innerHTML = `
    <div class="optional-tile pet-quantity-card">
      <div>
        <span>${opcional.label}</span>
        <strong>${formatCurrencyFromCents(opcional.unitPriceCents)} ${opcional.unitLabel}</strong>
        <small>Use para pets extras além dos já inclusos no plano.</small>
      </div>
      <label class="quantity-field">
        Quantidade
        <input id="pet-quantity" type="number" min="0" max="20" step="1" value="${state.petQuantity}" inputmode="numeric">
      </label>
      <div class="optional-total">
        <span>Total</span>
        <strong>${formatCurrencyFromCents(totalCents)}</strong>
      </div>
    </div>
  `;
  els.petIncludedNote.textContent = `* ${plano} inclui ${petsInclusos} ${petsInclusos === 1 ? "pet" : "pets"} no plano. Informe acima apenas pets adicionais.`;
}

function updateSummary() {
  try {
    const result = calculateQuote();
    state.selectedPriceCents = result.valorSelecionadoCents;
    state.currentResult = result;

    renderPriceOptions(result);
    renderPriceDetails(result);
    renderOptionals();

    els.summaryMainTotal.textContent = PLANOS[state.plano].label;
    els.summaryCaption.textContent = `Faixa técnica ${result.faixaFamiliarFinal}. Compare os valores nas combinações.`;
    els.summaryRange.textContent = result.faixaFamiliarFinal;
    els.summaryAverage.textContent = result.mediaFamiliarFinal.toFixed(2).replace(".", ",");
    els.summaryCondition.textContent = formatCurrencyFromCents(result.valorSelecionadoCents);
    els.summaryCore.textContent = `${getIncludedEntries().length} inclusos`;
    els.generateQuote.disabled = false;

    els.comboList.innerHTML = result.combos.map((combo) => `
      <li>
        <span>${getComboLabel(combo.opcionais)}</span>
        <strong>${formatCurrencyFromCents(combo.totalCents)}</strong>
      </li>
    `).join("");
  } catch (error) {
    state.currentResult = null;
    els.priceMin.textContent = "R$ 0,00";
    els.priceCurrent.textContent = "R$ 0,00";
    els.priceMax.textContent = "R$ 0,00";
    els.priceOptions.innerHTML = "";
    els.priceDetailsContent.innerHTML = `<p class="helper">${error.message}</p>`;
    renderOptionals();
    els.summaryMainTotal.textContent = "-";
    els.summaryCaption.textContent = error.message;
    els.summaryRange.textContent = "-";
    els.summaryAverage.textContent = "-";
    els.summaryCondition.textContent = "-";
    els.summaryCore.textContent = `${getIncludedEntries().length} inclusos`;
    els.comboList.innerHTML = `<li><span>${error.message}</span></li>`;
    els.generateQuote.disabled = true;
  }
}

function syncContactState() {
  state.sellerName = els.sellerName.value.trim();
  state.sellerWhatsapp = els.sellerWhatsapp.value.trim();
  state.clientName = els.clientName.value.trim();
}

function updateAge(id, value, shouldRenderList = true) {
  const entry = state.allAges.find((item) => item.id === id);
  if (!entry) return;

  entry.idade = Number(value);
  state.selectedPriceCents = null;
  if (shouldRenderList) renderAges();
  renderIncludedAssignment();
  updateSummary();
}

function updateParticipantType(id, tipo) {
  const entry = state.allAges.find((item) => item.id === id);
  if (!entry) return;

  entry.tipo = tipo;
  state.selectedPriceCents = null;
  renderAges();
  renderIncludedAssignment();
  updateSummary();
}

function removeAge(id) {
  state.allAges = state.allAges.filter((entry) => entry.id !== id);
  state.selectedPriceCents = null;
  renderAges();
  renderIncludedAssignment();
  updateSummary();
}

function updatePetQuantity(value) {
  state.petQuantity = Math.min(Math.max(Number.parseInt(value, 10) || 0, 0), 20);
  updateSummary();
}

function generateQuote() {
  syncContactState();
  const result = calculateQuote();
  const payload = {
    sellerName: state.sellerName || "Consultor Pagliaro",
    sellerWhatsapp: state.sellerWhatsapp || "",
    clientName: state.clientName || "Cliente",
    plano: state.plano,
    selectedPriceCents: state.selectedPriceCents,
    allAges: getClassifiedEntries().map(({ idade, tipo, incluso, motivo, label }) => ({ idade, tipo, incluso, motivo, label })),
    nucleoPrincipal: getIncludedEntries().map((entry) => entry.idade),
    adicionaisAvulsos: getLooseEntries().map((entry) => entry.idade),
    opcionais: getSelectedOptionalObjects(),
    result,
    createdAt: new Date().toISOString(),
  };

  sessionStorage.setItem("pagliaroQuote", JSON.stringify(payload));
  window.location.href = "orcamento.html";
}

function bindEvents() {
  [els.sellerName, els.sellerWhatsapp, els.clientName].forEach((input) => {
    input.addEventListener("input", syncContactState);
  });

  document.addEventListener("change", (event) => {
    const target = event.target;

    if (target.name === "plano") {
      state.plano = target.value;
      state.selectedPriceCents = null;
      normalizeParticipantTypes();
      renderPlans();
      renderAges();
      renderIncludedAssignment();
      updateSummary();
      return;
    }

    if (target.dataset.ageInput) {
      updateAge(target.dataset.ageInput, target.value);
      return;
    }

    if (target.dataset.typeSelect) {
      updateParticipantType(target.dataset.typeSelect, target.value);
      return;
    }

    if (target.name === "price-option") {
      state.selectedPriceCents = Number(target.value);
      updateSummary();
      return;
    }

    if (target.id === "pet-quantity") {
      updatePetQuantity(target.value);
    }
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target.id === "pet-quantity") {
      updatePetQuantity(target.value);
      return;
    }

    if (target.dataset.ageInput) {
      updateAge(target.dataset.ageInput, target.value, false);
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;

    if (target.dataset.removeAge) {
      removeAge(target.dataset.removeAge);
      return;
    }
  });

  els.addAge.addEventListener("click", () => {
    state.allAges.push(createAgeEntry(18));
    state.selectedPriceCents = null;
    renderAges();
    renderIncludedAssignment();
    updateSummary();
  });

  els.openPriceDetails.addEventListener("click", () => {
    if (state.currentResult) renderPriceDetails(state.currentResult);
    els.priceDetailsModal.showModal();
  });

  els.openPlanDetails.addEventListener("click", () => {
    renderPlanDetails();
    els.planDetailsModal.showModal();
  });

  els.closePriceDetails.addEventListener("click", () => {
    els.priceDetailsModal.close();
  });

  els.closePlanDetails.addEventListener("click", () => {
    els.planDetailsModal.close();
  });

  els.priceDetailsModal.addEventListener("click", (event) => {
    if (event.target === els.priceDetailsModal) {
      els.priceDetailsModal.close();
    }
  });

  els.planDetailsModal.addEventListener("click", (event) => {
    if (event.target === els.planDetailsModal) {
      els.planDetailsModal.close();
    }
  });

  els.generateQuote.addEventListener("click", generateQuote);
}

function renderAll() {
  normalizeParticipantTypes();
  renderPlans();
  renderAges();
  renderIncludedAssignment();
  updateSummary();
}

bindEvents();
renderAll();
