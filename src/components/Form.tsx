import { type SetStateAction, type Dispatch, useState } from 'react';
import { type SnippetData } from '../types/snippet';
import { nanoid } from 'nanoid';
import { Editor } from '@monaco-editor/react';
import { AnimatePresence, motion } from 'motion/react';
import { languageValidator } from '../utils/languageValildator';

interface FormProps {
  setIsFormOpen: Dispatch<SetStateAction<boolean>>;
  setData: Dispatch<SetStateAction<SnippetData[]>>;
  editingSnippet: SnippetData;
  setEditingSnippet: Dispatch<SetStateAction<SnippetData>>;
  setErrorSnippetId: Dispatch<SetStateAction<string>>;
  formName: string;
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
    e.preventDefault();
    const { name, value } = e.target;
    if (formName === 'edit') {
      setEditingSnippet((prev) => ({ ...prev, [name]: value }));
    } else {
      setFormInput((prev) => ({ ...prev, [name]: value }));
    }
  }

  function handleAddData(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    if (formName === 'edit') {
      e.preventDefault();
      setData((prev) =>
        prev.map((snippet: SnippetData) =>
          snippet.id === editingSnippet.id ? editingSnippet : snippet,
        ),
      );
      setEditingSnippet(null);
    } else {
      if (!formInput.snippet) return;
      e.preventDefault();
      setData((prev) => [...prev, formInput]);
      setIsFormOpen(false);
    }
  }

  function handleEditorChange(value: string | undefined) {
    if (formName === 'edit') {
      setEditingSnippet((prev) => ({
        ...prev,
        snippet: value || '',
      }));
    } else
      setFormInput((prev) => ({
        ...prev,
        snippet: value || '',
      }));
  }

  function handleTagAdding(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (
        (editingSnippet || formInput).tags.includes(
          tagInput.toLowerCase().trim(),
        )
      )
        return setErrorSnippetId(editingSnippet.id);
      if (formName === 'edit') {
        setEditingSnippet((prev: SnippetData) => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()],
        }));
      } else {
        setFormInput((prev) => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()],
        }));
      }

      setTagInput('');
    }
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
        <form className="flex flex-col gap-3 w-[80%] md:w-[50%] lg:w-[30%] h-[80%]  bg-black rounded-2xl p-[3%] text-white">
          <input
            type="text"
            placeholder="Title..."
            name="title"
            required
            value={formName === 'edit' ? editingSnippet.title : formInput.title}
            onChange={handleChange}
            className="border border-white/20 rounded-2xl px-2 py-1"
          />
          <div className="flex">
            {formTags.tags.map((tag) => (
              <span className="bg-gray-600 rounded-xl px-1 py-0.5 ">
                {tag}{' '}
                <span
                  className="cursor-pointer"
                  onClick={() =>
                    formName === 'edit'
                      ? setEditingSnippet((prev: SnippetData) => ({
                          ...prev,
                          tags: prev.tags.filter((curTag) => curTag !== tag),
                        }))
                      : setFormInput((prev) => ({
                          ...prev,
                          tags: prev.tags.filter((curTag) => curTag !== tag),
                        }))
                  }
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
            className="border border-white/20 rounded-2xl px-2 py-1"
          />
          <select
            required
            name="language"
            id="language"
            value={
              formName === 'edit' ? editingSnippet.language : formInput.language
            }
            onChange={handleChange}
            className="border border-white/20 rounded-2xl px-2 py-1 bg-black "
          >
            <option value="JS">JS</option>
            <option value="TS">TS</option>
            <option value="React">React</option>
          </select>
          <Editor
            height={'200px'}
            language={languageValidator(formInput.language)}
            theme="vs-dark"
            value={
              formName === 'edit' ? editingSnippet.snippet : formInput.snippet
            }
            onChange={handleEditorChange}
            className="border border-white/30 rounded-xl"
          ></Editor>
          <button
            className="bg-blue-500 rounded-2xl cursor-pointer"
            onClick={handleAddData}
          >
            Save Snippet
          </button>
          <button
            className="bg-yellow-500 rounded-2xl cursor-pointer"
            onClick={() =>
              formName === 'edit'
                ? setEditingSnippet(null)
                : setIsFormOpen((prev) => !prev)
            }
          >
            Cancel
          </button>
        </form>
      </motion.div>
    </AnimatePresence>
  );
}

export default Form;
