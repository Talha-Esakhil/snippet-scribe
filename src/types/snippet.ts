// export type Language = 'JS' | 'TS' | 'React' | 'Other';

export type SnippetData = {
  id: string;
  title: string;
  snippet: string;
  language: 'JS' | 'TS' | 'React' | 'Other';
  tags: string[];
  favorite: boolean;
  createdAt: string;
};
