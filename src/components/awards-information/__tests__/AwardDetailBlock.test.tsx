import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { AwardDetailBlock } from "../AwardDetailBlock";
import type { AwardDetail } from "@/types/awards";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

const baseAward: AwardDetail = {
  id: "top-talent",
  slug: "top-talent",
  title: "Top Talent",
  description: "Giải thưởng Top Talent vinh danh những cá nhân xuất sắc nhất.",
  imageUrl: "/assets/homepage/award-top-talent.png",
  awardCount: "10",
  awardUnit: "Đơn vị",
  prizeValues: [{ label: "cho mỗi giải thưởng", amount: "7.000.000 VNĐ" }],
};

describe("AwardDetailBlock", () => {
  it("renders the award image with correct dimensions", () => {
    render(<AwardDetailBlock award={baseAward} />);
    const img = screen.getByAltText("Top Talent");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("width", "336");
    expect(img).toHaveAttribute("height", "336");
  });

  it("renders the award title in gold", () => {
    render(<AwardDetailBlock award={baseAward} />);
    expect(screen.getByText("Top Talent")).toBeInTheDocument();
  });

  it("renders the award description", () => {
    render(<AwardDetailBlock award={baseAward} />);
    expect(
      screen.getByText(
        "Giải thưởng Top Talent vinh danh những cá nhân xuất sắc nhất."
      )
    ).toBeInTheDocument();
  });

  it("renders the award count with unit", () => {
    render(<AwardDetailBlock award={baseAward} />);
    expect(screen.getByText("Số lượng giải thưởng:")).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
    expect(screen.getByText("Đơn vị")).toBeInTheDocument();
  });

  it("renders the prize value", () => {
    render(<AwardDetailBlock award={baseAward} />);
    expect(screen.getByText("Giá trị giải thưởng:")).toBeInTheDocument();
    expect(screen.getByText("7.000.000 VNĐ")).toBeInTheDocument();
    expect(screen.getByText("cho mỗi giải thưởng")).toBeInTheDocument();
  });

  it("renders two prize tiers for Signature 2025", () => {
    const signatureAward: AwardDetail = {
      ...baseAward,
      id: "signature-2025-creator",
      title: "Signature 2025 - Creator",
      prizeValues: [
        { label: "cho giải cá nhân", amount: "5.000.000 VNĐ" },
        { label: "cho giải tập thể", amount: "8.000.000 VNĐ" },
      ],
    };
    render(<AwardDetailBlock award={signatureAward} />);
    expect(screen.getByText("5.000.000 VNĐ")).toBeInTheDocument();
    expect(screen.getByText("8.000.000 VNĐ")).toBeInTheDocument();
    expect(screen.getByText("cho giải cá nhân")).toBeInTheDocument();
    expect(screen.getByText("cho giải tập thể")).toBeInTheDocument();
  });

  it("sets the section id for deep linking", () => {
    const { container } = render(<AwardDetailBlock award={baseAward} />);
    expect(container.querySelector("#top-talent")).toBeInTheDocument();
  });
});
