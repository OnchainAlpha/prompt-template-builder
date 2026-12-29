const test = require("node:test");
const assert = require("node:assert/strict");
const { renderTemplate } = require("./model.js");
test("repeated variables have one control", () => {
  const r = renderTemplate("{{ who }} asks {{who}}", { who: "Tao" });
  assert.deepEqual(r.keys, ["who"]);
  assert.equal(r.text, "Tao asks Tao");
  assert.ok(r.ready);
});
test("no expansion of inserted data", () => {
  assert.equal(renderTemplate("{{x}}", { x: "{{nested}} $&" }).text, "{{nested}} $&");
  assert.equal(renderTemplate("{{constructor}}").ready, false);
});
test("blank and malformed values block copy", () => {
  assert.deepEqual(renderTemplate("{{x}} {{x}}", { x: "  " }).missing, ["x"]);
  assert.equal(renderTemplate("{{a-b}}").ready, false);
  assert.equal(renderTemplate(" ").ready, false);
});
