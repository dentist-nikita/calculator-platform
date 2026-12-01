"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function SearchBox() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const search = query.trim().toLowerCase();
    if (!search) {
      setError("Enter a calculator name or topic to search.");
      return;
    }
    if (["percent", "percentage", "change", "difference", "math"].some((term) => search.includes(term))) {
      router.push(search === "math" ? "/math" : "/percent-calculator.html");
      return;
    }
    setError("No matching calculator yet. Try “percentage” or browse Math.");
  }

  return (
    <form className="search-box" role="search" onSubmit={submit}>
      <label className="visually-hidden" htmlFor="calculator-search">Search calculators</label>
      <span className="search-box__icon" aria-hidden="true">⌕</span>
      <input
        id="calculator-search"
        type="search"
        value={query}
        onChange={(event) => { setQuery(event.target.value); setError(""); }}
        aria-describedby={error ? "search-feedback" : undefined}
        placeholder="What would you like to calculate?"
        autoComplete="off"
      />
      <button type="submit">Search <span aria-hidden="true">→</span></button>
      <span className="visually-hidden" role="status" id="search-feedback">{error}</span>
      {error ? <p className="search-box__error" role="alert">{error}</p> : null}
    </form>
  );
}
