import { useState } from 'react';
import type { SnippetData } from '../types/snippet';
import { initialData } from '../data/initialData';
import { snippetsFilterer } from '../utils/snippetsFilterer';

export function useSnipppets() {
  const [data, setData] = useState<SnippetData[]>(() => {
    const savedSnippets = localStorage.getItem('snippets');
    const initialSnippets =
      savedSnippets !== null ? JSON.parse(savedSnippets) : initialData;
    return initialSnippets;
  });
  const [editingSnippet, setEditingSnippet] = useState<SnippetData | null>(
    null,
  );
  const [filterSnippets, setFilterSnippets] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [errorSnippetId, setErrorSnippetId] = useState<string | null>(null);

  const filteredSnippets = snippetsFilterer(filterSnippets, data);

  function handleEditingSnippet(id: string) {
    const findEditingSnippet = data.find((snippet) => snippet.id === id);
    const found = findEditingSnippet;
    setEditingSnippet(found ?? null);
  }

  function handleSearch(snippets: SnippetData[]) {
    const searchedSnippets = snippets.filter(
      (snippet) =>
        snippet.title.toLowerCase().includes(search.toLowerCase()) ||
        snippet.tags.some(
          (tag) =>
            tag.toLowerCase().includes(search.toLowerCase()) ||
            snippet.language.toLowerCase().includes(search.toLowerCase()),
        ),
    );
    return searchedSnippets;
  }

  const searchWithFilter = handleSearch(filteredSnippets);

  return {
    data,
    setData,
    editingSnippet,
    setEditingSnippet,
    filterSnippets,
    setFilterSnippets,
    search,
    setSearch,
    errorSnippetId,
    setErrorSnippetId,
    handleEditingSnippet,
    searchWithFilter,
  };
}
