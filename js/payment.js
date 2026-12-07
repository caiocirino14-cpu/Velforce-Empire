/**
 * Velforce Payment Gateway (simulação estilo Mercado Pago / Stripe)
 * Em produção: trocar por SDK real (MercadoPago.js, Stripe.js, etc.)
 */
const VFPay = {
  // Configuração simulada
  config: {
    publicKey: "TEST-velforce-pk-demo",
    merchant: "VELFORCE EMPIRE LTDA",
    cnpj: "12.345.678/0001-90",
  },

  // Gera payload de pagamento (como um preference_id do MP)
  createPreference(order) {
    const id = "PREF-" + Date.now().toString(36).toUpperCase();
    return {
      id,
      init_point: "#",
      items: order.items,
      total: order.total,
      payer: order.payer,
      created: new Date().toISOString(),
    };
  },

  // Simula processamento no gateway
  async process(method, data) {
    await this._delay(1800 + Math.random() * 800);

    // Validações básicas
    if (method === "card") {
      const num = (data.number || "").replace(/\D/g, "");
      if (num.length < 13 || num.length > 19) {
        return { status: "rejected", status_detail: "cc_rejected_bad_filled_number", message: "Número do cartão inválido" };
      }
      if (!data.exp || !/^\d{2}\/\d{2}$/.test(data.exp)) {
        return { status: "rejected", status_detail: "cc_rejected_bad_filled_date", message: "Validade inválida" };
      }
      if (!data.cvv || data.cvv.length < 3) {
        return { status: "rejected", status_detail: "cc_rejected_bad_filled_security_code", message: "CVV inválido" };
      }
      // Cartão de teste que sempre rejeita
      if (num.startsWith("400000")) {
        return { status: "rejected", status_detail: "cc_rejected_other_reason", message: "Pagamento recusado pela operadora" };
      }
    }

    const paymentId = "PAY-" + Date.now().toString(36).toUpperCase();
    return {
      status: "approved",
      status_detail: "accredited",
      id: paymentId,
      method,
      installments: data.installments || 1,
      message: "Pagamento aprovado",
      transaction_amount: data.amount,
    };
  },

  // Gera código Pix copia-e-cola (EMV simulado)
  generatePix(amount, orderId) {
    const valor = amount.toFixed(2);
    const txid = orderId.replace(/\W/g, "").slice(0, 25);
    // Payload EMV simplificado (não é um Pix real, só visual)
    const emv =
      "00020126580014BR.GOV.BCB.PIX0136" +
      "velforce@empire.com.br" +
      "52040000530398654" +
      String(valor.length).padStart(2, "0") + valor +
      "5802BR5925VELFORCE EMPIRE LTDA6009SAO PAULO62" +
      String(txid.length + 4).padStart(2, "0") + "05" +
      String(txid.length).padStart(2, "0") + txid +
      "6304ABCD";
    return emv;
  },

  // Detecta bandeira do cartão
  cardBrand(number) {
    const n = (number || "").replace(/\D/g, "");
    if (/^4/.test(n)) return "visa";
    if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return "mastercard";
    if (/^3[47]/.test(n)) return "amex";
    if (/^6(?:011|5)/.test(n)) return "elo";
    if (/^(636368|438935|504175|451416|636297)/.test(n)) return "elo";
    return "generic";
  },

  brandLabel(b) {
    return { visa: "Visa", mastercard: "Mastercard", amex: "American Express", elo: "Elo", generic: "Cartão" }[b] || "Cartão";
  },

  // Parcelas
  installments(amount, max = 5) {
    const list = [];
    for (let i = 1; i <= max; i++) {
      const parcela = amount / i;
      list.push({
        installments: i,
        installment_amount: parcela,
        total: amount,
        label: i === 1
          ? `À vista · ${this._money(amount)}`
          : `${i}x de ${this._money(parcela)} sem juros`,
      });
    }
    return list;
  },

  _money(v) {
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  },
  _delay(ms) {
    return new Promise(r => setTimeout(r, ms));
  },
};
