'use strict';

const TEMPLATES = {
  shipped: 'Hi {{name}}, order {{orderId}} is on its way.',
  refunded: 'Hi {{name}}, order {{orderId}} was refunded.',
};

// TODO: escape HTML before we switch emails to text/html
function render(name, vars) {
  const template = TEMPLATES[name];
  if (!template) throw new Error(`unknown template: ${name}`);
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => String(vars[key] ?? ''));
}

module.exports = { render };
