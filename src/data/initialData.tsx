import type { SnippetData } from '../types/snippet';

export const initialData: SnippetData[] = [
  {
    id: '#12',
    title: 'useState In React',
    tags: ['React', 'Hooks'],
    snippet: 'const [state, setState] = useState(null);',
    language: 'React',
    favorite: true,
    createdAt: '2026-06-01',
  },
  {
    id: '#32',
    title: 'TypeScript Code',
    tags: ['ts', 'typescript'],
    snippet: 'const languageName: string = "typescript"',
    language: 'TS',
    favorite: false,
    createdAt: '2026-05-01',
  },
  {
    id: '#1',
    title: 'JS Example',
    tags: ['js', 'example'],
    snippet: 'const obj = {property: value}',
    language: 'JS',
    favorite: true,
    createdAt: '2026-05-11',
  },
];
