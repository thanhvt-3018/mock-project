import { HeartButton } from "./HeartButton";
import { CopyLinkButton } from "./CopyLinkButton";

export function KudoPostActions({
  heartCount,
  isHearted,
  kudoId,
}: {
  heartCount: number;
  isHearted: boolean;
  kudoId: string;
}) {
  return (
    <div className="flex items-center gap-6 pt-4">
      <HeartButton
        kudoId={kudoId}
        initialCount={heartCount}
        initialIsHearted={isHearted}
      />
      <CopyLinkButton kudoId={kudoId} />
    </div>
  );
}
