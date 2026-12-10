function extractText(item, preferDescription = true) {
  if (typeof item === "string") return item;
  if (preferDescription) {
    return (
      item.description || item.text || item.statement || JSON.stringify(item)
    );
  }
  return item.text || item.description || item.statement || JSON.stringify(item);
}

const SKIP_KEYS = new Set([
  "functional",
  "functional_requirements",
  "non_functional",
  "non_functional_requirements",
  "scope",
  "input_method",
  "metadata",
  "version",
  "project_name",
  "job_id",
  "uncertain",
]);

/**
 * Normalize backend requirements payloads of various shapes into uniform
 * `{ title, items: [{ id, text }] }[]` sections for the Final Requirements modal.
 */
export function normalizeRequirementsSections(raw) {
  if (!raw) return [];

  if (Array.isArray(raw.sections) && raw.sections.length > 0) {
    return raw.sections.map((s) => ({
      title: s.title || "Requirements",
      items: (s.items || []).map((it, idx) => ({
        id: it.id || it.requirement_id || `REQ-${idx + 1}`,
        text: extractText(it, false),
      })),
    }));
  }

  const reqObj = raw.final_requirements || raw.requirements || raw;
  const sections = [];

  const frList = reqObj.functional || reqObj.functional_requirements;
  if (Array.isArray(frList) && frList.length > 0) {
    sections.push({
      title: "Functional Requirements",
      items: frList.map((it, idx) => ({
        id: it.id || `FR-${idx + 1}`,
        text: extractText(it),
      })),
    });
  }

  const nfrList = reqObj.non_functional || reqObj.non_functional_requirements;
  if (Array.isArray(nfrList) && nfrList.length > 0) {
    sections.push({
      title: "Non-Functional Requirements",
      items: nfrList.map((it, idx) => ({
        id: it.id || `NFR-${idx + 1}`,
        text: extractText(it),
      })),
    });
  }

  if (typeof reqObj === "object" && reqObj !== null && !Array.isArray(reqObj)) {
    Object.keys(reqObj).forEach((key) => {
      if (SKIP_KEYS.has(key.toLowerCase())) return;
      if (Array.isArray(reqObj[key]) && reqObj[key].length > 0) {
        const formattedTitle = key
          .replace(/_/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase());
        sections.push({
          title: formattedTitle,
          items: reqObj[key].map((it, idx) => ({
            id:
              it.id ||
              it.requirement_id ||
              `${key.substring(0, 3).toUpperCase()}-${idx + 1}`,
            text: extractText(it),
          })),
        });
      }
    });
  }

  if (sections.length === 0 && Array.isArray(reqObj) && reqObj.length > 0) {
    sections.push({
      title: "Extracted Requirements",
      items: reqObj.map((it, idx) => ({
        id: it.id || it.requirement_id || `REQ-${idx + 1}`,
        text: extractText(it),
      })),
    });
  }

  if (sections.length === 0 && Array.isArray(raw.items) && raw.items.length > 0) {
    sections.push({
      title: "Requirements",
      items: raw.items.map((it, idx) => ({
        id: it.id || it.requirement_id || `REQ-${idx + 1}`,
        text: extractText(it, false),
      })),
    });
  }

  return sections;
}
