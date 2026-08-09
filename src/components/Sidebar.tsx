import { useState, type Dispatch, type SetStateAction } from 'react';
import snippetscribe from '../assets/snippetscribe.png';

interface SidebarProps {
  setIsFormOpen: Dispatch<SetStateAction<boolean>>;
  setFilterSnippets: Dispatch<SetStateAction<string>>;
  languagesForFilter: string[];
  isFormOpen: boolean;
}

function Sidebar({
  setIsFormOpen,
  setFilterSnippets,
  languagesForFilter,
  isFormOpen,
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  function handleSelectedCategory(
    e: React.MouseEvent<HTMLParagraphElement | HTMLElement, MouseEvent>,
  ) {
    const target = e.target as HTMLElement;
    const category = target.getAttribute('data-value');
    setFilterSnippets(category ?? '');
  }

  return (
    <div className="fixed z-4 top-[10%] left-0 h-[90%] lg:top-0 lg:h-screen animate-fade-left w-[80%] lg:justify-between bg-black text-white flex flex-col lg:rounded-none lg:border-r lg:border-r-white/20 p-[5%] lg:p-0 gap-5 lg:w-[15%]">
      <nav className="flex-1 p-[2%] ">
        <h2 className="text-center h-[15%] text-2xl place-content-center border-b border-white/50">
          <img src={snippetscribe} alt="logo" className="h-full lg:w-full" />
        </h2>
        <ul>
          <li
            className="text-xl p-[1%] lg:px-[4%] lg:py-[3%] rounded-sm leading-0.8 font-semibold cursor-pointer hover:bg-gray-600 acitve:bg-gray-600"
            data-value="all"
            onClick={(e) => handleSelectedCategory(e)}
          >
            All Snippets
          </li>
          <li
            className="text-xl p-[1%] lg:px-[4%] lg:py-[2%] rounded-sm leading-0.8 font-semibold cursor-pointer hover:bg-gray-600"
            data-value="favorite"
            onClick={(e) => handleSelectedCategory(e)}
          >
            Favorites 💗
          </li>
          <li
            className="flex flex-col cursor-pointer text-xl p-[1%] lg:px-[4%] lg:py-[2%] rounded-sm font-semibold hover:bg-gray-600"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? 'Languages ∨' : 'Languages ∧'}
            {isOpen ? (
              <div className="flex flex-col text-sm">
                {languagesForFilter.length > 0 ? (
                  languagesForFilter.map((language) => (
                    <p
                      className="px-1 py-2 text-base hover:bg-gray-900 active:bg-gray-900rounded-sm"
                      data-value={language.toLowerCase()}
                      onClick={(e) => handleSelectedCategory(e)}
                    >
                      {language}
                    </p>
                  ))
                ) : (
                  <p>Add Some Snippets</p>
                )}
              </div>
            ) : (
              ''
            )}
          </li>
        </ul>
      </nav>
      <button
        className="bg-blue-500 px-5 py-2 rounded-sm cursor-pointer mb-5"
        onClick={() => setIsFormOpen((prev) => !prev)}
      >
        {isFormOpen ? 'Close Form' : '+ Add Snippet'}
      </button>
    </div>
  );
}

export default Sidebar;
