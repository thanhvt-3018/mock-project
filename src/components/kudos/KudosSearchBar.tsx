import { SearchIcon } from "@/components/ui/icons/SearchIcon";

export function KudosSearchBar() {
  return (
    <div className="flex items-center gap-3 flex-1 h-14 px-6 border border-[#2E3940] rounded-full">
      <SearchIcon className="text-[#999] w-5 h-5 shrink-0" />
      <input
        type="text"
        placeholder="Tìm kiếm profile Sunner"
        className="bg-transparent text-sm text-white placeholder-[#999] outline-none w-full"
      />
    </div>
  );
}
