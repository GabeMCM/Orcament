export const MARKUPS = [40, 50, 60];

export const FAIXAS_ETARIAS = ["18-30", "31-45", "46-55", "56-65", "66-75", "76+"];

export const PLANOS = {
  plano3600: { label: "Suporte", capitalCents: 360000, code: "3600" },
  plano6000: { label: "Vida", capitalCents: 600000, code: "6000" },
  plano8000: { label: "Confort", capitalCents: 800000, code: "8000" },
  plano10000: { label: "Premium", capitalCents: 1000000, code: "10000" },
};

export const OPCIONAIS_VARIAVEIS = {
  pet700: { label: "+Pet adicional", unitLabel: "por pet", unitPriceCents: 1000 },
};

export const BENEFITS_BY_PLAN = {
  plano3600: [
    "Central de Atendimento 24h & WhatsApp.",
    "Assistência Funerária para titular e dependentes.",
    "Translado terrestre até 500 km ida/volta.",
    "Tanatopraxia.",
    "Descontos em farmácias Rede Pague Menos.",
    "Convênios nacionais com mais de 34 mil empresas.",
    "Telemedicina 24h com consultas online com especialistas.",
  ],
  plano6000: [
    "Central de Atendimento 24h & WhatsApp.",
    "Assistência Funerária para titular e dependentes.",
    "Translado terrestre até 1.000 km ida/volta.",
    "Tanatopraxia.",
    "Cremação atendidas as condições legais.",
    "Descontos em exames laboratoriais.",
    "Descontos em farmácias Rede Pague Menos.",
    "Convênios nacionais com mais de 34 mil empresas.",
    "Telemedicina 24h com consultas online com especialistas.",
    "Assistência Funeral Pet para cão/gato, 1 pet por plano.",
  ],
  plano8000: [
    "Central de Atendimento 24h & WhatsApp.",
    "Assistência Funerária para titular e dependentes.",
    "Translado terrestre até 1.000 km ida/volta.",
    "Translado aéreo até 1.000 km conforme malha e disponibilidade.",
    "Tanatopraxia.",
    "Cremação atendidas as condições legais.",
    "Descontos em exames laboratoriais.",
    "Descontos em farmácias Rede Pague Menos.",
    "Convênios nacionais com mais de 34 mil empresas.",
    "Telemedicina 24h com consultas online com especialistas.",
    "Assistência Funeral Pet para cão/gato, até 2 pets por plano.",
    "Prisma Milhagem / Cash Pontuação para cemitério.",
    "Assistência jurídica sem honorários.",
  ],
  plano10000: [
    "Central de Atendimento 24h & WhatsApp.",
    "Assistência Funerária para titular e dependentes.",
    "Translado terrestre até 1.000 km ida/volta.",
    "Translado aéreo até 1.000 km conforme malha e disponibilidade.",
    "Tanatopraxia.",
    "Cremação atendidas as condições legais.",
    "Descontos em exames laboratoriais.",
    "Descontos em farmácias Rede Pague Menos.",
    "Convênios nacionais com mais de 34 mil empresas.",
    "Telemedicina 24h com consultas online com especialistas.",
    "Assistência Funeral Pet para cão/gato, até 2 pets por plano.",
    "Prisma Milhagem / Cash Pontuação para cemitério.",
    "Assistência jurídica sem honorários.",
    "Assistência veicular em caso de óbito de terceiros.",
    "Seguro acidental de R$ 10.000 por pessoa.",
  ],
};

export const OPCIONAIS_FIXOS = {
  translado1000Km: { label: "Translado 1000 km" },
  translado2000Km: { label: "Translado 2000 km" },
  cemiterioAte4Mil: { label: "Cemitério até 4 mil" },
  cremacaoAte5Mil: { label: "Cremação até 5 mil" },
  pet700: { label: "Pet 700" },
};

export const PRECO_PLANOS_CENTS = {
  30: {
    "18-30": { plano3600: 3082, plano6000: 4755, plano8000: 6139, plano10000: 7519 },
    "31-45": { plano3600: 3546, plano6000: 5592, plano8000: 7295, plano10000: 8997 },
    "46-55": { plano3600: 4159, plano6000: 6655, plano8000: 8734, plano10000: 10813 },
    "56-65": { plano3600: 5653, plano6000: 9159, plano8000: 12081, plano10000: 15003 },
    "66-75": { plano3600: 7006, plano6000: 11392, plano8000: 15046, plano10000: 18700 },
    "76+": { plano3600: 9682, plano6000: 15777, plano8000: 20855, plano10000: 25933 },
  },
  40: {
    "18-30": { plano3600: 3319, plano6000: 5120, plano8000: 6611, plano10000: 8098 },
    "31-45": { plano3600: 3819, plano6000: 6023, plano8000: 7856, plano10000: 9689 },
    "46-55": { plano3600: 4479, plano6000: 7167, plano8000: 9406, plano10000: 11645 },
    "56-65": { plano3600: 6088, plano6000: 9864, plano8000: 13011, plano10000: 16157 },
    "66-75": { plano3600: 7545, plano6000: 12268, plano8000: 16203, plano10000: 20139 },
    "76+": { plano3600: 10427, plano6000: 16991, plano8000: 22459, plano10000: 27928 },
  },
  50: {
    "18-30": { plano3600: 3556, plano6000: 5486, plano8000: 7083, plano10000: 8676 },
    "31-45": { plano3600: 4091, plano6000: 6453, plano8000: 8417, plano10000: 10381 },
    "46-55": { plano3600: 4799, plano6000: 7679, plano8000: 10078, plano10000: 12477 },
    "56-65": { plano3600: 6523, plano6000: 10568, plano8000: 13940, plano10000: 17311 },
    "66-75": { plano3600: 8084, plano6000: 13144, plano8000: 17361, plano10000: 21577 },
    "76+": { plano3600: 11172, plano6000: 18204, plano8000: 24064, plano10000: 29923 },
  },
  60: {
    "18-30": { plano3600: 3793, plano6000: 5852, plano8000: 7556, plano10000: 9255 },
    "31-45": { plano3600: 4364, plano6000: 6883, plano8000: 8979, plano10000: 11073 },
    "46-55": { plano3600: 5119, plano6000: 8191, plano8000: 10750, plano10000: 13309 },
    "56-65": { plano3600: 6958, plano6000: 11273, plano8000: 14869, plano10000: 18465 },
    "66-75": { plano3600: 8623, plano6000: 14021, plano8000: 18518, plano10000: 23016 },
    "76+": { plano3600: 11916, plano6000: 19418, plano8000: 25668, plano10000: 31918 },
  },
};

export const PRECO_OPCIONAIS_VARIAVEIS_CENTS = {
  30: {
    "18-30": { translado1000Km: 2403, translado2000Km: 4807, cemiterioAte4Mil: 2746, cremacaoAte5Mil: 3433, pet700: 481 },
    "31-45": { translado1000Km: 2974, translado2000Km: 5949, cemiterioAte4Mil: 3399, cremacaoAte5Mil: 4249, pet700: 595 },
    "46-55": { translado1000Km: 3638, translado2000Km: 7276, cemiterioAte4Mil: 4157, cremacaoAte5Mil: 5197, pet700: 728 },
    "56-65": { translado1000Km: 5114, translado2000Km: 10227, cemiterioAte4Mil: 5844, cremacaoAte5Mil: 7305, pet700: 1023 },
    "66-75": { translado1000Km: 6395, translado2000Km: 12790, cemiterioAte4Mil: 7308, cremacaoAte5Mil: 9135, pet700: 1279 },
    "76+": { translado1000Km: 8886, translado2000Km: 17772, cemiterioAte4Mil: 10155, cremacaoAte5Mil: 12694, pet700: 1777 },
  },
  40: {
    "18-30": { translado1000Km: 2588, translado2000Km: 5176, cemiterioAte4Mil: 2958, cremacaoAte5Mil: 3697, pet700: 518 },
    "31-45": { translado1000Km: 3203, translado2000Km: 6406, cemiterioAte4Mil: 3661, cremacaoAte5Mil: 4576, pet700: 641 },
    "46-55": { translado1000Km: 3918, translado2000Km: 7835, cemiterioAte4Mil: 4477, cremacaoAte5Mil: 5596, pet700: 784 },
    "56-65": { translado1000Km: 5507, translado2000Km: 11014, cemiterioAte4Mil: 6293, cremacaoAte5Mil: 7867, pet700: 1101 },
    "66-75": { translado1000Km: 6887, translado2000Km: 13773, cemiterioAte4Mil: 7870, cremacaoAte5Mil: 9838, pet700: 1377 },
    "76+": { translado1000Km: 9570, translado2000Km: 19139, cemiterioAte4Mil: 10936, cremacaoAte5Mil: 13670, pet700: 1914 },
  },
  50: {
    "18-30": { translado1000Km: 2773, translado2000Km: 5546, cemiterioAte4Mil: 3169, cremacaoAte5Mil: 3961, pet700: 555 },
    "31-45": { translado1000Km: 3432, translado2000Km: 6864, cemiterioAte4Mil: 3922, cremacaoAte5Mil: 4903, pet700: 686 },
    "46-55": { translado1000Km: 4198, translado2000Km: 8395, cemiterioAte4Mil: 4797, cremacaoAte5Mil: 5996, pet700: 840 },
    "56-65": { translado1000Km: 5900, translado2000Km: 11800, cemiterioAte4Mil: 6743, cremacaoAte5Mil: 8429, pet700: 1180 },
    "66-75": { translado1000Km: 7379, translado2000Km: 14757, cemiterioAte4Mil: 8432, cremacaoAte5Mil: 10541, pet700: 1476 },
    "76+": { translado1000Km: 10253, translado2000Km: 20507, cemiterioAte4Mil: 11717, cremacaoAte5Mil: 14647, pet700: 2051 },
  },
  60: {
    "18-30": { translado1000Km: 2958, translado2000Km: 5916, cemiterioAte4Mil: 3380, cremacaoAte5Mil: 4225, pet700: 592 },
    "31-45": { translado1000Km: 3661, translado2000Km: 7322, cemiterioAte4Mil: 4183, cremacaoAte5Mil: 5230, pet700: 732 },
    "46-55": { translado1000Km: 4477, translado2000Km: 8955, cemiterioAte4Mil: 5117, cremacaoAte5Mil: 6396, pet700: 895 },
    "56-65": { translado1000Km: 6294, translado2000Km: 12587, cemiterioAte4Mil: 7192, cremacaoAte5Mil: 8990, pet700: 1259 },
    "66-75": { translado1000Km: 7871, translado2000Km: 15741, cemiterioAte4Mil: 8994, cremacaoAte5Mil: 11243, pet700: 1574 },
    "76+": { translado1000Km: 10937, translado2000Km: 21874, cemiterioAte4Mil: 12498, cremacaoAte5Mil: 15623, pet700: 2187 },
  },
};

export const PRECO_OPCIONAIS_FIXOS_CENTS = {
  30: { translado1000Km: 4654, translado2000Km: 9308, cemiterioAte4Mil: 5318, cremacaoAte5Mil: 6648, pet700: 931 },
  40: { translado1000Km: 5012, translado2000Km: 10024, cemiterioAte4Mil: 5727, cremacaoAte5Mil: 7160, pet700: 1002 },
  50: { translado1000Km: 5370, translado2000Km: 10740, cemiterioAte4Mil: 6137, cremacaoAte5Mil: 7671, pet700: 1074 },
  60: { translado1000Km: 5728, translado2000Km: 11456, cemiterioAte4Mil: 6546, cremacaoAte5Mil: 8182, pet700: 1146 },
};

export function formatCurrencyFromCents(valueCents) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valueCents / 100);
}

export function getPlanoPrecoCents(markup, faixaEtaria, plano) {
  return PRECO_PLANOS_CENTS[markup][faixaEtaria][plano];
}

export function getOpcionalVariavelPrecoCents(markup, faixaEtaria, opcional) {
  return PRECO_OPCIONAIS_VARIAVEIS_CENTS[markup][faixaEtaria][opcional];
}

export function getOpcionalFixoPrecoCents(markup, opcional) {
  return PRECO_OPCIONAIS_FIXOS_CENTS[markup][opcional];
}
