import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { AwardCard } from "@/src/components/home/award-card";

describe("AwardCard", () => {
  it("links to Awards Information with the category hash anchor (ID-47-52)", () => {
    render(
      <AwardCard
        slug="top-talent"
        title="Top Talent"
        description="desc"
        detailLabel="Details"
        nameImage="/home/award-top-talent.png"
      />,
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/awards-information#top-talent");
    expect(screen.getByRole("heading", { name: "Top Talent" })).toBeInTheDocument();
  });
});
