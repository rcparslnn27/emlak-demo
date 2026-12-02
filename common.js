window.SiteUtils = (() => {
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const price = (value, deal) => {
    const amount = new Intl.NumberFormat("tr-TR", {
      style: "currency", currency: "TRY", maximumFractionDigits: 0
    }).format(Number(value) || 0);
    return amount + (deal === "rent" ? " / ay" : "");
  };

  const phoneDigits = value => String(value || "").replace(/\D/g, "");
  const whatsappUrl = (number, message = "") => {
    const digits = phoneDigits(number);
    if (!digits) return "";
    let normalized = digits;
    if (normalized.startsWith("00")) normalized = normalized.slice(2);
    if (normalized.startsWith("0")) normalized = "90" + normalized.slice(1);
    if (normalized.length === 10) normalized = "90" + normalized;
    return "https://wa.me/" + normalized + (message ? "?text=" + encodeURIComponent(message) : "");
  };

  const phoneUrl = value => {
    const digits = phoneDigits(value);
    return digits ? "tel:+" + (digits.startsWith("0") ? "90" + digits.slice(1) : digits) : "";
  };

  const safeUrl = value => {
    const raw = String(value || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };

  const imageUrl = value => {
    const raw = String(value || "").trim();
    return /^https:\/\//i.test(raw) ? raw : "";
  };

  return { esc, price, whatsappUrl, phoneUrl, safeUrl, imageUrl };
})();
