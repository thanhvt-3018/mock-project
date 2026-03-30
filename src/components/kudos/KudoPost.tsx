import { KudoPostSender } from "./KudoPostSender";
import { KudoPostMedia } from "./KudoPostMedia";
import { KudoPostActions } from "./KudoPostActions";
import type { KudoPost as KudoPostType } from "@/types/kudos";

function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${hours}:${minutes} - ${month}/${day}/${year}`;
}

const MAX_VISIBLE_HASHTAGS = 5;

export function KudoPost({ post, onViewDetail }: { post: KudoPostType; onViewDetail?: (post: KudoPostType) => void }) {
  const visibleHashtags = post.hashtags.slice(0, MAX_VISIBLE_HASHTAGS);
  const hasOverflow = post.hashtags.length > MAX_VISIBLE_HASHTAGS;

  return (
    <article className="py-8 border-b border-[#2E3940] cursor-pointer" onClick={() => onViewDetail?.(post)}>
      <div className="flex flex-col gap-4">
        <KudoPostSender
          sender={post.sender}
          receiver={post.receiver}
          timestamp={formatTimestamp(post.createdAt)}
          category={post.category}
        />

        <p className="text-sm text-white leading-5">{post.content}</p>

        <KudoPostMedia media={post.media} />

        <div className="flex flex-wrap gap-2">
          {visibleHashtags.map((tag) => (
            <span key={tag} className="text-sm font-bold text-[#FFEA9E]">
              {tag}
            </span>
          ))}
          {hasOverflow && (
            <span className="text-sm font-bold text-[#FFEA9E]">...</span>
          )}
        </div>

        <KudoPostActions
          heartCount={post.heartCount}
          isHearted={post.isHearted}
          kudoId={post.id}
        />
      </div>
    </article>
  );
}
