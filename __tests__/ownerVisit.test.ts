import { beforeEach, describe, expect, it } from "vitest";

import { isOwnerVisit } from "@/utils/ownerVisit";

const visit = (search: string) => window.history.replaceState(null, "", `/${search}`);

describe("isOwnerVisit", () => {
  beforeEach(() => {
    window.localStorage.clear();
    visit("");
  });

  it("counts normal visits", () => {
    expect(isOwnerVisit()).toBe(false);
  });

  it("?notrack=1 skips the visit and remembers the browser", () => {
    visit("?notrack=1");
    expect(isOwnerVisit()).toBe(true);
    visit("");
    expect(isOwnerVisit()).toBe(true);
  });

  it("?notrack=0 removes the mark", () => {
    visit("?notrack=1");
    isOwnerVisit();
    visit("?notrack=0");
    expect(isOwnerVisit()).toBe(false);
    visit("");
    expect(isOwnerVisit()).toBe(false);
  });
});
