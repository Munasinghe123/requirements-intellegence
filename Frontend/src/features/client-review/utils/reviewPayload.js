function toEditableItem(item, index, preferDescription = false) {
  const text = preferDescription
    ? item.description ||
      item.text ||
      (typeof item === "string" ? item : JSON.stringify(item))
    : item.text ||
      item.description ||
      (typeof item === "string" ? item : JSON.stringify(item));

  return {
    id: item.requirement_id || item.id || `i-${index}`,
    text,
    originalText: text,
    deleted: false,
    isNew: false,
    needs_review: Boolean(item.needs_review),
    issue_type: item.issue_type || null,
    review_reason: item.review_reason || null,
  };
}

/**
 * Normalize backend `client_view` / requirements payload into a flat editable list.
 */
export function parseReviewItems(clientView) {
  if (!clientView) return [];

  if (Array.isArray(clientView)) {
    return clientView.map((item, idx) => toEditableItem(item, idx));
  }

  if (Array.isArray(clientView.items)) {
    return clientView.items.map((item, idx) => toEditableItem(item, idx));
  }

  if (Array.isArray(clientView.sections)) {
    const out = [];
    clientView.sections.forEach((sec) => {
      sec.items?.forEach((item) => {
        out.push(toEditableItem(item, out.length));
      });
    });
    return out;
  }

  if (clientView.specified_requirements) {
    const sr = clientView.specified_requirements;
    const all = [
      ...(sr.functional || []),
      ...(sr.non_functional || []),
      ...(sr.uncertain || []),
    ];
    return all.map((item, idx) => toEditableItem(item, idx, true));
  }

  if (
    Array.isArray(clientView.functional) ||
    Array.isArray(clientView.non_functional)
  ) {
    const all = [
      ...(clientView.functional || []),
      ...(clientView.non_functional || []),
      ...(clientView.uncertain || []),
    ];
    return all.map((item, idx) => toEditableItem(item, idx, true));
  }

  return [];
}

/**
 * Map local editable requirement items to the backend review submission payload.
 */
export function buildReviewPayload(items) {
  return items.map((item) => {
    if (item.deleted) {
      return { id: item.id, action: "delete", text: item.originalText };
    }
    if (item.isNew) {
      return { id: item.id, action: "add", text: item.text };
    }
    if (item.text !== item.originalText) {
      return { id: item.id, action: "edit", text: item.text };
    }
    return { id: item.id, action: "keep", text: item.text };
  });
}
