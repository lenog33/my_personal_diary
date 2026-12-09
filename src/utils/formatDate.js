// Macht aus "2026-12-09" → "9. Dezember 2026"
export const formatDate = (dateString) => {
  // "T00:00:00" anhängen, damit das Datum in der LOKALEN Zeitzone gelesen wird.
  // Ohne das liest JavaScript "2026-12-09" als Mitternacht UTC, und in
  // Zeitzonen westlich von UTC (z. B. USA) würde der Vortag angezeigt.
  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};
