// Substitua pelo WhatsApp real da Thyfane com DDD (ex.: 5521999999999)
const WHATSAPP_NUMERO = "5521999999999";

const servicoEl = document.getElementById("servico");
const modalidadeEl = document.getElementById("modalidade");
const turnoEl = document.getElementById("turno");
const bairroEl = document.getElementById("bairro");
const valorTotalEl = document.getElementById("valorTotal");
const previewMsgEl = document.getElementById("previewMsg");
const btnWhatsEl = document.getElementById("btnWhats");
const btnCopiarEl = document.getElementById("btnCopiar");

function formatBRL(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function atualizarResumo() {
  const [nomeServico, precoServico] = servicoEl.value.split("|");
  const [nomeModalidade, taxa] = modalidadeEl.value.split("|");
  const turno = turnoEl.value;
  const bairro = bairroEl.value.trim();

  const total = Number(precoServico) + Number(taxa);
  valorTotalEl.textContent = formatBRL(total);

  const trechoBairro = (Number(taxa) > 0 && bairro) ? ` (bairro: ${bairro})` : "";
  const mensagem = `Olá Thyfane! Vim pela Vitrine Digital e gostaria de agendar ${nomeServico} na modalidade ${nomeModalidade}${trechoBairro}, valor estimado ${formatBRL(total)}, com preferência pelo turno da ${turno}. Quais horários você tem disponíveis?`;

  previewMsgEl.textContent = `"${mensagem}"`;
  btnWhatsEl.href = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
  btnWhatsEl.dataset.msg = mensagem;
}

[servicoEl, modalidadeEl, turnoEl, bairroEl].forEach((el) => {
  el.addEventListener("input", atualizarResumo);
  el.addEventListener("change", atualizarResumo);
});

btnCopiarEl.addEventListener("click", () => {
  navigator.clipboard.writeText(btnWhatsEl.dataset.msg || "").then(() => {
    btnCopiarEl.textContent = "Mensagem copiada!";
    setTimeout(() => { btnCopiarEl.textContent = "Copiar mensagem"; }, 2000);
  });
});

atualizarResumo();
