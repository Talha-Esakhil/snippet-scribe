import type { SnippetData } from '../types/snippet';

export function getLanguages(data: SnippetData[]) {
  const languages = data?.map((snippet) => snippet.language.toLowerCase());

  if (languages) {
    const uniqueLanguages = new Set([...languages]);
    return [...uniqueLanguages];
  }
}
