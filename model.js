function renderTemplate(template, values = {}) {
  const keys = new Set(),
    missing = new Set();
  const text = template.replace(/\{\{\s*([A-Za-z][A-Za-z0-9_]*)\s*\}\}/g, (original, key) => {
    keys.add(key);
    const value = Object.hasOwn(values, key) ? String(values[key] ?? "").trim() : "";
    if (!value) {
      missing.add(key);
      return original;
    }
    return value;
  });
  const invalid = template
    .replace(/\{\{\s*([A-Za-z][A-Za-z0-9_]*)\s*\}\}/g, "")
    .match(/\{\{|\}\}/g);
  return {
    text,
    keys: [...keys],
    missing: [...missing],
    ready: !!template.trim() && missing.size === 0 && !invalid,
  };
}
if (typeof module !== "undefined") module.exports = { renderTemplate };
