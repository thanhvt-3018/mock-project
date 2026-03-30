import Image from "next/image";
import { PlayIcon } from "@/components/ui/icons/PlayIcon";
import type { MediaItem } from "@/types/kudos";

export function KudoPostMedia({ media }: { media: MediaItem[] }) {
  if (media.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {media.map((item) => (
        <div key={item.id} className="relative">
          {item.type === "video" ? (
            <div className="relative w-20 h-20 rounded-lg overflow-hidden">
              <Image
                src={item.thumbnailUrl ?? item.url}
                alt="Video thumbnail"
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <PlayIcon className="text-white w-10 h-10" />
              </div>
            </div>
          ) : (
            <Image
              src={item.url}
              alt="Kudos media"
              width={80}
              height={80}
              className="w-20 h-20 rounded-lg object-cover"
            />
          )}
        </div>
      ))}
    </div>
  );
}
