import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "电路回路规划";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "circuit_plan",
    description: "电路回路规划：按参数精确计算，返回详细结果（行业经验估算）。",
    parameters: {"area":{"type":"number","required":true,"description":"建筑面积（平方米）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const area = Number(a.area);
  let circuits;
  if (area <= 90) circuits = 8;
  else if (area <= 140) circuits = 10;
  else circuits = 12;
  return { output: { area, suggested_circuits: circuits, breakdown: ["照明1路", "普通插座1-2路", "厨房1路(4mm²)", "卫生间1路", "空调2-4路(独立)", "大功率电器各1路"], note: "经验建议回路数（不含弱电）：照明、插座、厨房、卫生间、空调、大功率各成回路；空调与电热水器等大功率建议4mm²专线独立回路。" } };
})(args),
  }));
}

export { apply, inject, name };
