import { KudoPost } from "./KudoPost";
import { mockKudosPosts } from "@/data/mock-kudos";
import type { KudoPost as KudoPostType } from "@/types/kudos";

export function KudosFeed({ posts = mockKudosPosts, onViewDetail }: { posts?: KudoPostType[]; onViewDetail?: (post: KudoPostType) => void }) {
  if (posts.length === 0) {
    return (
      <div className="flex items-center justify-center py-16">
        <p className="text-[#999] text-sm">Chưa có kudos nào.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {posts.map((post) => (
        <KudoPost key={post.id} post={post} onViewDetail={onViewDetail} />
      ))}
    </div>
  );
}
