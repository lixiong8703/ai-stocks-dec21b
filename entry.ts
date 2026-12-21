// The entry line for: AI Stocks or Bitcoin: One Line, One Year Out
// (u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b)
// The $730B figure is the four largest hyperscalers' roughly $730
// billion of guided 2026 capital expenditure (Slicast, updated
// November 15, 2026; $720-740B range as of October 29, 2026).
export const ENTRY =
  "AI stocks will beat Bitcoin over the next 12 months: they sell shovels to a $730B gold rush, while Bitcoin waits for the next buyer to believe harder.";

export const MAX_CHARS = 180;

export function checkEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  for (const required of ["AI stocks", "Bitcoin", "next 12 months"]) {
    if (!line.includes(required)) {
      throw new Error(`entry must mention "${required}"`);
    }
  }
}
