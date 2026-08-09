import { type SetStateAction, type Dispatch, useState } from 'react';
import { type SnippetData } from '../types/snippet';
import { nanoid } from 'nanoid';
import { Editor } from '@monaco-editor/react';
import { AnimatePresence, motion } from 'motion/react';
import { languageValidator } from '../utils/languageValildator';

interface FormProps {
  setIsFormOpen?: Dispatch<SetStateAction<boolean>>;
  setData: Dispatch<SetStateAction<SnippetData[]>>;
  editingSnippet?: SnippetData | null;
  setEditingSnippet?: Dispatch<SetStateAction<SnippetData | null>>;
  setErrorSnippetId?: Dispatch<SetStateAction<string | null>>;
  formName: 'add' | 'edit';
}

type FormInputs = {
  id: string;
  title: string;
  tags: string[];
  language: 'JS' | 'TS' | 'React' | 'Other';
  snippet: string;
  favorite: false;
  createdAt: string;
};

function Form({
  setIsFormOpen,
  setData,
  editingSnippet,
  setEditingSnippet,
  setErrorSnippetId,
  formName,
}: FormProps) {
  const [formInput, setFormInput] = useState<FormInputs>({
    id: nanoid(8),
    title: '',
    tags: [],
    language: 'JS',
    favorite: false,
    snippet: '',
    createdAt: '2026-06-01',
  });
  const [tagInput, setTagInput] = useState<string>('');

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = e.target;

    if (formName === 'edit' && setEditingSnippet) {
      setEditingSnippet((prev) => {
        if (!prev) return null;

        return {
          ...prev,
          [name]: value,
        } as SnippetData;
      });
    } else {
      setFormInput((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  }

  function handleAddData(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    if (formName === 'edit') {
      e.preventDefault();
      if (!editingSnippet) return;
      setData((prev) =>
        prev.map((snippet: SnippetData) =>
          snippet.id === editingSnippet.id ? editingSnippet : snippet,
        ),
      );
      setEditingSnippet?.(null);
    } else {
      if (!formInput.snippet.trim()) return;
      e.preventDefault();
      setData((prev) => [...prev, formInput]);
      setIsFormOpen?.(false);
    }
  }

  function handleEditorChange(value: string | undefined) {
    const newValue = value || '';

    if (formName === 'edit' && setEditingSnippet) {
      setEditingSnippet((prev) => {
        if (!prev) return prev;

        return {
          ...prev,
          snippet: newValue,
        };
      });
    } else {
      setFormInput((prev) => ({
        ...prev,
        snippet: newValue,
      }));
    }
  }

  function handleTagAdding(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter' && e.key !== 'ArrowRight') return;

    e.preventDefault();

    const cleanedTag = tagInput.trim().toLowerCase();
    if (!cleanedTag) return;

    const currentTags =
      formName === 'edit' ? (editingSnippet?.tags ?? []) : formInput.tags;

    if (currentTags.includes(cleanedTag)) {
      setErrorSnippetId?.(editingSnippet?.id ?? null);
      return;
    }

    if (formName === 'edit' && setEditingSnippet) {
      setEditingSnippet((prev) => {
        if (!prev) return prev;

        return {
          ...prev,
          tags: [...prev.tags, cleanedTag],
        };
      });
    } else {
      setFormInput((prev) => ({
        ...prev,
        tags: [...prev.tags, cleanedTag],
      }));
    }

    setTagInput('');
  }

  const formTags = formName === 'edit' ? editingSnippet : formInput;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
        className="flex justify-center w-full"
      >
        <form className="mt-[5%] lg:mt-[0%] flex flex-col gap-3 w-[80%] md:w-[50%] lg:w-[30%] h-[60%] lg:h-[80%] bg-black rounded-2xl p-[3%] text-white">
          <input
            type="text"
            placeholder="Title..."
            name="title"
            required
            value={
              formName === 'edit' ? editingSnippet?.title : formInput.title
            }
            onChange={handleChange}
            className="border border-white/20 rounded-2xl px-2 py-1"
          />
          <div className="flex">
            {formTags?.tags.map((tag) => (
              <span className="bg-gray-600 rounded-xl px-1 py-0.5 ">
                {tag}{' '}
                <span
                  className="cursor-pointer"
                  onClick={() => {
                    if (formName === 'edit' && setEditingSnippet) {
                      setEditingSnippet((prev) => {
                        if (!prev) return prev;

                        return {
                          ...prev,
                          tags: prev.tags.filter((curTag) => curTag !== tag),
                        };
                      });
                    } else {
                      setFormInput((prev) => ({
                        ...prev,
                        tags: prev.tags.filter((curTag) => curTag !== tag),
                      }));
                    }
                  }}
                >
                  ✕
                </span>
              </span>
            ))}
          </div>
          <input
            type="text"
            name="tags"
            placeholder="type tag and hit enter"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagAdding}
            enterKeyHint="done"
            className="border border-white/20 rounded-2xl px-2 py-1"
          />
          <select
            required
            name="language"
            id="language"
            value={
              formName === 'edit'
                ? editingSnippet?.language
                : formInput.language
            }
            onChange={handleChange}
            className="border border-white/20 rounded-2xl px-2 py-1 bg-black "
          >
            <option value="JS">JS</option>
            <option value="TS">TS</option>
            <option value="React">React</option>
          </select>
          <Editor
            height="200px"
            language={languageValidator(
              formName === 'edit'
                ? (editingSnippet?.language ?? 'JS')
                : formInput.language,
            )}
            theme="vs-dark"
            value={
              formName === 'edit'
                ? (editingSnippet?.snippet ?? '')
                : formInput.snippet
            }
            onChange={handleEditorChange}
            className="border border-white/30 rounded-xl"
          />

          <button
            className="bg-blue-500 rounded-2xl cursor-pointer"
            onClick={handleAddData}
          >
            Save Snippet
          </button>
          <button
            className="bg-yellow-500 rounded-2xl cursor-pointer"
            onClick={(e) => {
              e.preventDefault();

              if (formName === 'edit') {
                setEditingSnippet?.(null);
              } else {
                setIsFormOpen?.((prev) => !prev);
              }
            }}
          >
            Cancel
          </button>
        </form>
      </motion.div>
    </AnimatePresence>
  );
}

export default Form;
