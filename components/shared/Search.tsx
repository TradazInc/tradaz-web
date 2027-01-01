"use client";

import { Input, InputGroup } from "@chakra-ui/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { LuSearch } from "react-icons/lu";
import { useDebouncedCallback } from "use-debounce";

interface Props {
  placeholder: string;
  searchField: string;
}

export default function Search({ searchField, placeholder }: Props) {
  const { replace } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const inputRef = useRef<HTMLInputElement>(null);
  const value = searchParams.get(searchField);

  // Empty the input when the search is cleared elsewhere, but not while typing
  useEffect(() => {
    const input = inputRef.current;
    if (!value && input && input !== document.activeElement) input.value = "";
  }, [value]);

  const handleSearch = useDebouncedCallback((searchValue: string) => {
    const params = new URLSearchParams(searchParams);
    if (searchValue) {
      params.set(searchField, searchValue);
    } else {
      params.delete(searchField);
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <InputGroup startElement={<LuSearch />} w={72}>
      <Input
        ref={inputRef}
        size={"xs"}
        borderRadius={"full"}
        placeholder={placeholder}
        onChange={(e) => handleSearch(e.target.value)}
        defaultValue={value ?? undefined}
      />
    </InputGroup>
  );
}
