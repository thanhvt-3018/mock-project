import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { KudoPostSender } from "../KudoPostSender";
import type { UserInfo } from "@/types/kudos";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

const sender: UserInfo = {
  id: "u1",
  name: "Nguyễn Văn Anh",
  email: "anh@test.com",
  department: "D4 - Web",
  avatarUrl: "/avatar1.png",
  starRating: 3,
};

const receiver: UserInfo = {
  id: "u2",
  name: "Trần Thị Bình",
  email: "binh@test.com",
  department: "D1 - Mobile",
  avatarUrl: "/avatar2.png",
  starRating: 4,
};

describe("KudoPostSender", () => {
  it("renders sender name and department", () => {
    render(
      <KudoPostSender
        sender={sender}
        receiver={receiver}
        timestamp="18:00 - 10/30/2025"
        category="IDOL GIỚI TRẺ"
      />
    );
    expect(screen.getByText("Nguyễn Văn Anh")).toBeInTheDocument();
    expect(screen.getByText("D4 - Web")).toBeInTheDocument();
  });

  it("renders receiver name and department", () => {
    render(
      <KudoPostSender
        sender={sender}
        receiver={receiver}
        timestamp="18:00 - 10/30/2025"
        category="IDOL GIỚI TRẺ"
      />
    );
    expect(screen.getByText("Trần Thị Bình")).toBeInTheDocument();
    expect(screen.getByText("D1 - Mobile")).toBeInTheDocument();
  });

  it("renders timestamp", () => {
    render(
      <KudoPostSender
        sender={sender}
        receiver={receiver}
        timestamp="18:00 - 10/30/2025"
        category="IDOL GIỚI TRẺ"
      />
    );
    expect(screen.getByText("18:00 - 10/30/2025")).toBeInTheDocument();
  });

  it("renders category badge", () => {
    render(
      <KudoPostSender
        sender={sender}
        receiver={receiver}
        timestamp="18:00 - 10/30/2025"
        category="IDOL GIỚI TRẺ"
      />
    );
    expect(screen.getByText("IDOL GIỚI TRẺ")).toBeInTheDocument();
  });

  it("renders sender and receiver avatars", () => {
    render(
      <KudoPostSender
        sender={sender}
        receiver={receiver}
        timestamp="18:00 - 10/30/2025"
        category="TOP TALENT"
      />
    );
    const avatars = screen.getAllByRole("img");
    expect(avatars.length).toBeGreaterThanOrEqual(2);
  });
});
