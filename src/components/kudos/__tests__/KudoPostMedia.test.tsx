import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { KudoPostMedia } from "../KudoPostMedia";
import type { MediaItem } from "@/types/kudos";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

describe("KudoPostMedia", () => {
  it("renders nothing when media array is empty", () => {
    const { container } = render(<KudoPostMedia media={[]} />);
    expect(container.firstElementChild).toBeNull();
  });

  it("renders image thumbnails", () => {
    const media: MediaItem[] = [
      { id: "m1", type: "image", url: "/img1.jpg" },
      { id: "m2", type: "image", url: "/img2.jpg" },
    ];
    render(<KudoPostMedia media={media} />);
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(2);
  });

  it("renders video thumbnail with play overlay", () => {
    const media: MediaItem[] = [
      { id: "m1", type: "video", url: "/video.mp4", thumbnailUrl: "/thumb.jpg" },
    ];
    const { container } = render(<KudoPostMedia media={media} />);
    expect(screen.getByRole("img")).toBeInTheDocument();
    const playIcon = container.querySelector("[aria-hidden]");
    expect(playIcon).toBeInTheDocument();
  });

  it("renders mix of images and videos", () => {
    const media: MediaItem[] = [
      { id: "m1", type: "image", url: "/img1.jpg" },
      { id: "m2", type: "video", url: "/video.mp4", thumbnailUrl: "/thumb.jpg" },
    ];
    render(<KudoPostMedia media={media} />);
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(2);
  });
});
