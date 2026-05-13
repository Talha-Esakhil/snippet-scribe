import { useState } from 'react';
import type { SnippetData } from '../types/snippet';

function EditForm({
  editingSnippet,
  setEditingSnippet,
  setData,
  setErrorSnippetId,
}) {
  const [tagInput, setTagInput] = useState('');
  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    e.preventDefault();
    const { name, value } = e.target;
    setEditingSnippet((prev: SnippetData) => ({ ...prev, [name]: value }));
  }

  function handleTagAdding(e: React.KeyboardEvent<HTMLInputElement>) {
    if (editingSnippet.tags.includes(tagInput.toLowerCase().trim()))
      return setErrorSnippetId(editingSnippet.id);
    if (e.key === 'Enter') {
      e.preventDefault();
      setEditingSnippet((prev: SnippetData) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));

      setTagInput('');
    }
  }

  return (
    <div className="mt-10 flex justify-center w-full">
      <form className="flex flex-col gap-3 w-[80%] md:w-[60%]  lg:w-[40%] bg-black rounded-2xl p-[5%] text-white">
        <input
          type="text"
          placeholder="Title..."
          name="title"
          required
          value={editingSnippet.title}
          onChange={handleChange}
          className="border border-white/20 rounded-2xl px-2 py-1"
        />
        <div className="flex">
          {editingSnippet.tags.map((tag: string, i: number) => (
            <span className="bg-gray-600 rounded-xl px-1 py-0.5">
              {tag}
              <span
                className="cursor-pointer"
                onClick={() =>
                  setEditingSnippet((prev: SnippetData) => ({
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
          value={editingSnippet.language}
          onChange={handleChange}
          className="border border-white/20 rounded-2xl px-2 py-1 bg-black "
        >
          <option value="js">JS</option>
          <option value="ts">TS</option>
          <option value="react">React</option>
          <option value="other">Other</option>
        </select>
        <textarea
          name="snippet"
          id="snippet"
          value={editingSnippet.snippet}
          onChange={handleChange}
          required
          placeholder="Enter Snippet..."
          className="font-mono border h-20 border-white/20 px-2 rounded-2xl "
        />
        <button
          className="bg-blue-500 rounded-2xl cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            setData((prev) =>
              prev.map((snippet: SnippetData) =>
                snippet.id === editingSnippet.id ? editingSnippet : snippet,
              ),
            );
            setEditingSnippet(null);
          }}
        >
          Save Snippet
        </button>
        <button
          className="bg-yellow-500 rounded-2xl cursor-pointer"
          onClick={() => {
            setEditingSnippet(null);
          }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditForm;
