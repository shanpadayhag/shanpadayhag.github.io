import { describe, expect, it } from "vitest";
import { portfolioContent } from "@/features/portfolio/data_sources/content/portfolio-content";

describe("the showcased projects", () => {
  it("are DaiBX first, then Savings Tracker and Study Aid, and nothing else", () => {
    expect(portfolioContent.projects.map((project) => project.name)).toEqual([
      "DaiBX",
      "Savings Tracker",
      "Study Aid",
    ]);
  });
});
