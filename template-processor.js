
class TemplateProcessor {
  constructor(template) {
    this.template = template;
  }

  fillIn(dictionary) {
    const dict = dictionary || {};

    // Replace all occurrences of {{ property }} where property may have whitespace around it
    return this.template.replace(/{{\s*([\w.]+)\s*}}/g, (match, propName) => {
      const value = dict[propName];

      // If not found, replace with empty string
      if (value === undefined || value === null) return "";

      // Ensure we return a string
      return String(value);
    });
  }
}

// Make available globally in the browser (for script tag usage)
if (typeof window !== "undefined") {
  window.TemplateProcessor = TemplateProcessor;
}