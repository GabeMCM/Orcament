import {
  FAIXAS_ETARIAS,
  MARKUPS,
  getPlanoPrecoCents,
} from "./data.js";

export const IDADE_MINIMA_MEDIA_FAMILIAR = 18;

export const PESOS_FAIXA_ETARIA = {
  "18-30": 24,
  "31-45": 33,
  "46-55": 20,
  "56-65": 14,
  "66-75": 6,
  "76+": 3,
};

export const CONDICAO_PRECO_BASE = 40;

export const FATORES_MORTALIDADE_FAIXA_ETARIA = {
  "18-30": 0.0008,
  "31-45": 0.002,
  "46-55": 0.006,
  "56-65": 0.014,
  "66-75": 0.035,
  "76+": 0.085,
};

export const PESOS_TECNICOS_FAIXA_ETARIA = {
  "18-30": 0.0192,
  "31-45": 0.066,
  "46-55": 0.12,
  "56-65": 0.196,
  "66-75": 0.21,
  "76+": 0.255,
};

export const AVISOS_PLANO = {
  plano3600: "Suporte inclui titular, cônjuge, filhos solteiros e netos. Pessoas fora desses vínculos devem ser marcadas como avulsas.",
  plano6000: "Vida inclui tudo do Suporte, mais pai, mãe, sogro e sogra. Pessoas fora desses vínculos devem ser marcadas como avulsas.",
  plano8000: "Confort inclui tudo do Vida, mais até 2 familiares adicionais. Acima disso, marque como avulso.",
  plano10000: "Premium inclui tudo do Confort, mais 2 familiares adicionais, totalizando até 4 familiares adicionais. Acima disso, marque como avulso.",
};

export const TIPOS_FAMILIAR = {
  titular: { label: "Titular", limiteUnico: true },
  conjuge: { label: "Cônjuge", limiteUnico: true },
  pai: { label: "Pai", limiteUnico: true },
  mae: { label: "Mãe", limiteUnico: true },
  sogro: { label: "Sogro", limiteUnico: true },
  sogra: { label: "Sogra", limiteUnico: true },
  filhoSolteiro: { label: "Filho solteiro" },
  neto: { label: "Neto" },
  familiarAdicional: { label: "Familiar adicional incluso" },
  adicionalAvulso: { label: "+Adicional" },
};

export const TIPOS_FAMILIARES_POR_PLANO = {
  plano3600: ["titular", "conjuge", "filhoSolteiro", "neto", "adicionalAvulso"],
  plano6000: ["titular", "conjuge", "pai", "mae", "sogro", "sogra", "filhoSolteiro", "neto", "adicionalAvulso"],
  plano8000: [
    "titular",
    "conjuge",
    "pai",
    "mae",
    "sogro",
    "sogra",
    "filhoSolteiro",
    "neto",
    "familiarAdicional",
    "adicionalAvulso",
  ],
  plano10000: [
    "titular",
    "conjuge",
    "pai",
    "mae",
    "sogro",
    "sogra",
    "filhoSolteiro",
    "neto",
    "familiarAdicional",
    "adicionalAvulso",
  ],
};

export const LIMITE_FAMILIAR_ADICIONAL_INCLUSO = {
  plano3600: 0,
  plano6000: 0,
  plano8000: 2,
  plano10000: 4,
};

export function getTiposFamiliaresPorPlano(plano) {
  return TIPOS_FAMILIARES_POR_PLANO[plano];
}

export function classificarParticipantes(plano, participantes) {
  const tiposPermitidos = getTiposFamiliaresPorPlano(plano);
  const usados = new Map();
  let familiaresAdicionaisInclusos = 0;
  const limiteFamiliaresAdicionais = LIMITE_FAMILIAR_ADICIONAL_INCLUSO[plano];

  return participantes.map((participante) => {
    const tipoPermitido = tiposPermitidos.includes(participante.tipo);
    const config = TIPOS_FAMILIAR[participante.tipo];
    let incluso = tipoPermitido && participante.tipo !== "adicionalAvulso";
    let motivo = incluso ? "Incluso" : "Avulso";

    if (incluso && config?.limiteUnico) {
      const totalUsado = usados.get(participante.tipo) || 0;
      incluso = totalUsado === 0;
      motivo = incluso ? "Incluso" : "Avulso: duplicado";
      usados.set(participante.tipo, totalUsado + 1);
    }

    if (incluso && participante.tipo === "familiarAdicional") {
      incluso = familiaresAdicionaisInclusos < limiteFamiliaresAdicionais;
      motivo = incluso ? "Incluso" : "Avulso: excedente";
      familiaresAdicionaisInclusos += 1;
    }

    return {
      ...participante,
      incluso,
      motivo,
      label: config?.label || "Participante",
    };
  });
}

const ORDEM_FAIXAS = Object.fromEntries(FAIXAS_ETARIAS.map((faixa, index) => [faixa, index]));

export function getFaixaEtariaPorIdade(idade) {
  if (idade < IDADE_MINIMA_MEDIA_FAMILIAR) return null;
  if (idade <= 30) return "18-30";
  if (idade <= 45) return "31-45";
  if (idade <= 55) return "46-55";
  if (idade <= 65) return "56-65";
  if (idade <= 75) return "66-75";
  return "76+";
}

export function getFaixaEtariaPorMedia(media) {
  if (media <= 30) return "18-30";
  if (media <= 45) return "31-45";
  if (media <= 55) return "46-55";
  if (media <= 65) return "56-65";
  if (media <= 75) return "66-75";
  return "76+";
}

export function getPercentualAdicionalPorIdade(idade) {
  if (idade <= 45) return 0.1;
  if (idade <= 65) return 0.08;
  return 0.05;
}

export function getCondicoesPermitidasPorPlano(plano) {
  return MARKUPS.filter((condicao) => {
    if (plano === "plano10000" && condicao === 60) return false;
    return true;
  });
}

export function calcularMediaPonderadaFamiliar(beneficiarios, modelo = "comercial") {
  const adultos = beneficiarios
    .map((beneficiario) => ({
      ...beneficiario,
      faixa: getFaixaEtariaPorIdade(beneficiario.idade),
    }))
    .filter((beneficiario) => beneficiario.faixa !== null);

  if (adultos.length === 0) {
    throw new Error("Informe ao menos um beneficiário com 18 anos ou mais.");
  }

  const totais = adultos.reduce(
    (acc, beneficiario) => {
      const peso = modelo === "tecnico"
        ? PESOS_TECNICOS_FAIXA_ETARIA[beneficiario.faixa]
        : PESOS_FAIXA_ETARIA[beneficiario.faixa];

      return {
        idadePonderada: acc.idadePonderada + beneficiario.idade * peso,
        peso: acc.peso + peso,
      };
    },
    { idadePonderada: 0, peso: 0 },
  );

  return totais.idadePonderada / totais.peso;
}

export function calcularFaixaFamiliar(beneficiarios, modelo = "comercial") {
  const media = calcularMediaPonderadaFamiliar(beneficiarios, modelo);

  return {
    media,
    faixa: getFaixaEtariaPorMedia(media),
  };
}

export function calcularAdicionalBeneficiarioCents(markup, plano, beneficiario) {
  const faixaBeneficiario = getFaixaEtariaPorIdade(beneficiario.idade);

  if (!faixaBeneficiario) {
    throw new Error("Beneficiários adicionais pagos devem ter 18 anos ou mais.");
  }

  const percentual = getPercentualAdicionalPorIdade(beneficiario.idade);
  const valorBaseFaixaBeneficiarioCents = getPlanoPrecoCents(markup, faixaBeneficiario, plano);

  return {
    faixaBeneficiario,
    percentual,
    valorBaseFaixaBeneficiarioCents,
    valorAdicionalCents: Math.round(valorBaseFaixaBeneficiarioCents * percentual),
  };
}

export function calcularPlanoFamiliar(input, modelo = "comercial") {
  const beneficiariosAdicionaisPagos = input.beneficiariosAdicionaisPagos || [];
  const familiaInicial = [...input.beneficiariosGratuitos];
  const faixaInicial = calcularFaixaFamiliar(familiaInicial, modelo);
  const valorBaseCents = getPlanoPrecoCents(input.markup, faixaInicial.faixa, input.plano);

  let valorAtualCents = valorBaseCents;
  let faixaAtual = faixaInicial.faixa;
  const familiaComAdicionais = [...familiaInicial];
  const adicionais = [];

  for (const beneficiario of beneficiariosAdicionaisPagos) {
    const faixaAntes = faixaAtual;
    const proximaFamilia = [...familiaComAdicionais, beneficiario];
    const faixaDepois = calcularFaixaFamiliar(proximaFamilia, modelo).faixa;
    const subiuFaixa = ORDEM_FAIXAS[faixaDepois] > ORDEM_FAIXAS[faixaAntes];

    if (subiuFaixa) {
      valorAtualCents = getPlanoPrecoCents(input.markup, faixaDepois, input.plano);
    } else {
      const adicional = calcularAdicionalBeneficiarioCents(input.markup, input.plano, beneficiario);
      valorAtualCents += adicional.valorAdicionalCents;

      adicionais.push({
        beneficiario,
        ...adicional,
        faixaFamiliarAntes: faixaAntes,
        faixaFamiliarDepois: faixaDepois,
        mudouFaixaFamiliar: false,
        valorAposInclusaoCents: valorAtualCents,
      });
    }

    if (subiuFaixa) {
      adicionais.push({
        beneficiario,
        faixaBeneficiario: getFaixaEtariaPorIdade(beneficiario.idade) || faixaDepois,
        percentual: 0,
        valorBaseFaixaBeneficiarioCents: getPlanoPrecoCents(input.markup, faixaDepois, input.plano),
        valorAdicionalCents: 0,
        faixaFamiliarAntes: faixaAntes,
        faixaFamiliarDepois: faixaDepois,
        mudouFaixaFamiliar: true,
        valorAposInclusaoCents: valorAtualCents,
      });
    }

    familiaComAdicionais.push(beneficiario);
    faixaAtual = faixaDepois;
  }

  const faixaFinal = calcularFaixaFamiliar(familiaComAdicionais, modelo);
  const valorTetoCents = getPlanoPrecoCents(input.markup, faixaFinal.faixa, input.plano);
  const deveAplicarTeto = ORDEM_FAIXAS[faixaFinal.faixa] > ORDEM_FAIXAS[faixaInicial.faixa];
  const valorFinalCents = deveAplicarTeto ? Math.min(valorAtualCents, valorTetoCents) : valorAtualCents;

  return {
    markup: input.markup,
    plano: input.plano,
    modelo,
    mediaFamiliarInicial: faixaInicial.media,
    faixaFamiliarInicial: faixaInicial.faixa,
    mediaFamiliarFinal: faixaFinal.media,
    faixaFamiliarFinal: faixaFinal.faixa,
    valorBaseCents,
    adicionais,
    valorAntesTetoCents: valorAtualCents,
    valorTetoCents,
    tetoAplicado: valorFinalCents < valorAtualCents,
    valorFinalCents,
  };
}

export function calcularFaixaNegociacao({ plano, nucleoPrincipal, adicionaisAvulsos }) {
  const condicoesPermitidas = getCondicoesPermitidasPorPlano(plano);
  const menorCondicao = condicoesPermitidas[0];
  const maiorCondicao = condicoesPermitidas[condicoesPermitidas.length - 1];
  const detalhes = condicoesPermitidas.map((condicao) => {
    const input = {
      markup: condicao,
      plano,
      beneficiariosGratuitos: nucleoPrincipal,
      beneficiariosAdicionaisPagos: adicionaisAvulsos,
    };
    const comercial = calcularPlanoFamiliar(input, "comercial");
    const tecnico = calcularPlanoFamiliar(input, "tecnico");
    const minimoFormulaCents = Math.round((comercial.valorFinalCents + tecnico.valorFinalCents * 2) / 3);

    return {
      condicao,
      comercial,
      tecnico,
      minimoFormulaCents,
      maximoCents: tecnico.valorFinalCents,
    };
  });
  const detalheMinimo = detalhes.find((detalhe) => detalhe.condicao === menorCondicao);
  const detalheMaximo = detalhes.find((detalhe) => detalhe.condicao === maiorCondicao);
  const comercial = detalheMinimo.comercial;
  const tecnico = detalheMaximo.tecnico;
  const minimoCents = detalheMinimo.minimoFormulaCents;
  const maximoCents = detalheMaximo.tecnico.valorFinalCents;
  const semDesconto = minimoCents === maximoCents;

  return {
    comercial,
    tecnico,
    semDesconto,
    minimoCents,
    maximoCents,
    menorCondicao,
    maiorCondicao,
    detalhes,
  };
}

export function calcularOrcamento({ plano, nucleoPrincipal, adicionaisAvulsos, opcionais, valorSelecionadoCents }) {
  const negociacao = calcularFaixaNegociacao({ plano, nucleoPrincipal, adicionaisAvulsos });
  const valorBaseEscolhidoCents = clampCents(
    valorSelecionadoCents ?? negociacao.maximoCents,
    negociacao.minimoCents,
    negociacao.maximoCents,
  );
  const combos = gerarCombinacoesOpcionais(opcionais).map((combo) => {
    const opcionaisCents = combo.reduce(
      (total, opcional) => total + (opcional.totalCents ?? opcional.unitPriceCents ?? 0),
      0,
    );

    return {
      opcionais: combo,
      opcionaisCents,
      totalCents: valorBaseEscolhidoCents + opcionaisCents,
    };
  });

  return {
    ...negociacao.tecnico,
    negociacao,
    valorComercialCents: negociacao.comercial.valorFinalCents,
    valorTecnicoCents: negociacao.tecnico.valorFinalCents,
    valorMinimoCents: negociacao.minimoCents,
    valorMaximoCents: negociacao.maximoCents,
    menorCondicao: negociacao.menorCondicao,
    maiorCondicao: negociacao.maiorCondicao,
    detalhesPrecos: negociacao.detalhes,
    valorSelecionadoCents: valorBaseEscolhidoCents,
    valorFinalCents: valorBaseEscolhidoCents,
    semDesconto: negociacao.semDesconto,
    condicao: CONDICAO_PRECO_BASE,
    combos,
  };
}

function clampCents(value, min, max) {
  return Math.min(Math.max(Number(value), min), max);
}

export function gerarCombinacoesOpcionais(opcionais) {
  const selecionados = opcionais || [];
  const combos = [[]];

  for (const opcional of selecionados) {
    const tamanhoAtual = combos.length;
    for (let index = 0; index < tamanhoAtual; index += 1) {
      combos.push([...combos[index], opcional]);
    }
  }

  return combos.sort((a, b) => a.length - b.length || getComboLabel(a).localeCompare(getComboLabel(b)));
}

export function getComboLabel(combo) {
  if (combo.length === 0) return "Plano";
  return `Plano ${combo.map((opcional) => opcional.label).join(" ")}`;
}
