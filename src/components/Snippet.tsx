import { useEffect, type Dispatch, type SetStateAction } from 'react';
import { Prism as SyntaxHiglighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { AnimatePresence, motion } from 'motion/react';
import Error from './Error';
import type { SnippetData } from '../types/snippet';
import { languageValidator } from '../utils/languageValildator';

type SnippetProps = {
  snippetData: SnippetData;
  setCopiedId: Dispatch<SetStateAction<boolean>>;
  onEditingSnippet: (id: string) => void;
  setData: Dispatch<SetStateAction<SnippetData[]>>;
  errorSnippetId: string | null;
  setErrorSnippetId: Dispatch<SetStateAction<string | null>>;
};

function Snippet({
  snippetData,
  setCopiedId,
  onEditingSnippet,
  setData,
  errorSnippetId,
  setErrorSnippetId,
}: SnippetProps) {
  function handleCopyText() {
    navigator.clipboard.writeText(snippetData.snippet);
    setCopiedId(true);
    setTimeout(() => {
      setCopiedId(false);
    }, 1000);
  }

  useEffect(
    function () {
      setTimeout(() => {
        setErrorSnippetId(null);
      }, 1000);
    },
    [setErrorSnippetId],
  );

  function handleDeletion(id: string) {
    setData((prev) => prev.filter((dataObj) => dataObj.id !== id));
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.25 }}
        className="bg-black rounded-xl text-white p-5 w-[90%] md:w-[40%] flex flex-col place-content-center gap-3"
      >
        <div className="flex justify-between">
          <h3>{snippetData.title}</h3>
          <p className="bg-cyan-500 rounded-2xl px-2 text-black">
            {snippetData.language}
          </p>
        </div>
        {errorSnippetId === snippetData.id && (
          <Error error={"can't add the same tag twice!"} />
        )}
        <p className="mb-2 flex flex-wrap">
          Tags:
          {snippetData.tags.map((tag: string) => (
            <span className="bg-cyan-500 rounded-xl m-0.5 px-1 py-0.5">
              {tag}
            </span>
          ))}
        </p>

        <div className="min-h-30 max-h-44 overflow-y-auto bg-gray-800 rounded-md">
          <SyntaxHiglighter
            language={languageValidator(snippetData.language)}
            style={oneDark}
          >
            {snippetData.snippet}
          </SyntaxHiglighter>
        </div>
        <div className="flex justify-between gap-1 mt-5">
          <div className="flex gap-1">
            <button
              className="px-2 bg-white/10 text-white rounded-2xl cursor-pointer"
              onClick={handleCopyText}
            >
              Copy
            </button>

            <button
              className="px-2 bg-white/10 text-white rounded-2xl cursor-pointer"
              onClick={() => onEditingSnippet(snippetData.id)}
            >
              Edit
            </button>
            <button
              className="px-2 bg-white/10 text-white rounded-2xl cursor-pointer"
              onClick={() => handleDeletion(snippetData.id)}
            >
              Delete
            </button>
          </div>
          <div>
            <button
              onClick={() =>
                setData((prev) =>
                  prev.map((snippet) => {
                    return snippet.id === snippetData.id
                      ? { ...snippet, favorite: !snippet.favorite }
                      : snippet;
                  }),
                )
              }
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill={`${snippetData.favorite ? 'red' : 'none'}`}
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 cursor-pointer"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                />
              </svg>
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default Snippet;
