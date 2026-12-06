"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface SearchFormBoxProps {
  initialQuery: string;
}

export function SearchFormBox({ initialQuery }: SearchFormBoxProps) {
  const router = useRouter();
  const [inputValue, setInputValue] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) {
      router.push("/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex items-center h-[46px] rounded-full border border-[#242424] bg-white px-5 shadow-xs focus-within:border-[#00584B]"
    >
      <input
        type="search"
        name="q"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search products, e.g. A2 Ghee"
        aria-label="Search products"
        className="flex-1 bg-transparent text-[15px] text-[#1C2B26] placeholder:text-[#6B5D55] focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className="pl-2 text-[#1C2B26] hover:text-[#00584B] cursor-pointer"
      >
        <Search className="w-5 h-5" />
      </button>
    </form>
  );
}
