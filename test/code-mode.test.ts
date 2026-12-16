import { describe, expect, it, vi } from "vitest"
import { createFlightCodeMode } from "../src/code-mode.js"

describe("published Code Mode dependency chain", () => {
  it("creates its execution tool without contacting an AI provider", () => {
    const structuredOutput = vi.fn(async () => ({ data: [], rawText: "[]" }))
    const adapter = { model: "fixture", structuredOutput } as Parameters<typeof createFlightCodeMode>[0]
    const result = createFlightCodeMode(adapter)
    expect(result.tool.name).toBe("execute_typescript")
    expect(result.systemPrompt).toContain("analyzeFlightImage")
    expect(structuredOutput).not.toHaveBeenCalled()
  })
})
