// fill('Hello {name}', { name: 'Ann' }) → 'Hello Ann'
export const fill = (template, vars = {}) =>
  template.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match))
