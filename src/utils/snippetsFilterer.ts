import type { SnippetData } from '../types/snippet';

export function snippetsFilterer(filterSnippets: string, data: SnippetData[]) {
  if (filterSnippets === 'all') return data;
  if (filterSnippets === 'favorite') {
    return data.filter((snippet) => snippet.favorite && snippet);
  }
  return data.filter(
    (snippet) => snippet.language.toLowerCase() === filterSnippets && snippet,
  );
}
