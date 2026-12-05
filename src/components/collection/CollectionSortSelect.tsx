"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface CollectionSortSelectProps {
  currentSort: string;
}

export function CollectionSortSelect({
  currentSort,
}: CollectionSortSelectProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = new URLSearchParams(searchParams.toString());
    next.set("sort", e.target.value);
    router.push(`?${next.toString()}`, { scroll: false });
  };

  return (
    <div className="flex items-center gap-2 text-[13px]">
      <label
        htmlFor="collection-sort"
        className="font-semibold text-[#5C6B65] whitespace-nowrap"
      >
        Sort by:
      </label>
      <select
        id="collection-sort"
        value={currentSort}
        onChange={handleChange}
        className="h-[38px] rounded-[8px] border border-[#D8D3C8] bg-white px-3 text-[13px] font-semibold text-[#1C2B26] focus:outline-none focus:border-[#00584B]"
      >
        <option value="best-selling">Best selling</option>
        <option value="manual">Featured</option>
        <option value="title-ascending">Alphabetically, A-Z</option>
        <option value="title-descending">Alphabetically, Z-A</option>
        <option value="price-ascending">Price, low to high</option>
        <option value="price-descending">Price, high to low</option>
      </select>
    </div>
  );
}
