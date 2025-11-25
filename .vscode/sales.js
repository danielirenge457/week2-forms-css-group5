// Auto calculate subtotal, VAT, total, and balance

const qty = document.getElementById("quantitySold");
const price = document.getElementById("unitPrice");
const discount = document.getElementById("discountPercent");

const subtotal = document.getElementById("subTotal");
const tax = document.getElementById("taxVAT");
const total = document.getElementById("totalAmount");

const amountPaid = document.getElementById("amountPaid");
const balance = document.getElementById("changeBalance");

qty.addEventListener("input", calc);
price.addEventListener("input", calc);
discount.addEventListener("input", calc);
amountPaid.addEventListener("input", calcBalance);

function calc() {
  const q = Number(qty.value);
  const p = Number(price.value);
  const d = Number(discount.value);

  if (q > 0 && p > 0) {
    let sub = q * p;
    let discountAmount = sub * (d / 100);
    sub = sub - discountAmount;

    subtotal.value = sub.toFixed(2);

    let vat = sub * 0.18;
    tax.value = vat.toFixed(2);

    total.value = (sub + vat).toFixed(2);
  }
}

function calcBalance() {
  const t = Number(total.value);
  const paid = Number(amountPaid.value);

  if (paid > 0 && t > 0) {
    balance.value = (paid - t).toFixed(2);
  }
}
