document.addEventListener('DOMContentLoaded', () => {
  const qty = document.getElementById('sales_quantitySold');
  const unitPrice = document.getElementById('sales_unitPrice');
  const discount = document.getElementById('sales_discountPercent');
  const subTotal = document.getElementById('sales_subTotal');
  const taxVAT = document.getElementById('sales_taxVAT');
  const totalAmount = document.getElementById('sales_totalAmount');
  const amountPaid = document.getElementById('sales_amountPaid');
  const changeBalance = document.getElementById('sales_changeBalance');

  if (!qty || !unitPrice || !subTotal || !taxVAT || !totalAmount) return;

  const TAX_RATE = 0.18; // 18% VAT, adjust if needed

  function recalc() {
    const q = Number(qty.value) || 0;
    const p = Number(unitPrice.value) || 0;
    const dPct = Number(discount && discount.value) || 0;

    let subtotal = q * p;
    const discountAmt = subtotal * (dPct / 100);
    subtotal = Math.max(0, subtotal - discountAmt);

    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    subTotal.value = subtotal ? subtotal.toFixed(2) : '';
    taxVAT.value = tax ? tax.toFixed(2) : '';
    totalAmount.value = total ? total.toFixed(2) : '';

    if (amountPaid) {
      const paid = Number(amountPaid.value) || 0;
      const change = paid - total;
      changeBalance.value = (change || change === 0) ? change.toFixed(2) : '';
    }
  }

  qty.addEventListener('input', recalc);
  unitPrice.addEventListener('input', recalc);
  if (discount) discount.addEventListener('input', recalc);
  if (amountPaid) amountPaid.addEventListener('input', recalc);
});
