// Auto-calculate total = quantity × unit price
document.addEventListener('DOMContentLoaded', () => {
  const qty = document.getElementById("quantity");
  const price = document.getElementById("unitPrice");
  const total = document.getElementById("totalAmount");

  if (!qty || !price || !total) return; // safe-guard if elements are missing

  // Recalculate whenever the user types
  qty.addEventListener("input", calcTotal);
  price.addEventListener("input", calcTotal);

  function calcTotal() {
    const q = Number(qty.value) || 0;
    const p = Number(price.value) || 0;

    if (q > 0 && p > 0) {
      total.value = (q * p).toFixed(2);
    } else {
      total.value = "";
    }
  }
});
