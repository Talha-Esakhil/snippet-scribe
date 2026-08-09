import type { Dispatch, SetStateAction } from 'react';

type HeaderProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  showScreenSidebar: boolean;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  inputRef: React.RefObject<HTMLInputElement | null>;
  isFormOpen: boolean;
  setIsFormOpen: Dispatch<SetStateAction<boolean>>;
};

function Header({
  isOpen,
  setIsOpen,
  showScreenSidebar,
  search,
  setSearch,
  inputRef,
  isFormOpen,
  setIsFormOpen,
}: HeaderProps) {
  return (
    <div className="flex fixed top-0 left-0 w-full justify-between items-center text-white p-[2%] bg-black h-[10%] lg:ml-[15%] z-6">
      {!showScreenSidebar && (
        <p
          className="text-2xl cursor-pointer z-5"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </p>
      )}
      <div className="flex gap-1 px-[5%] py-[2%] w-full justify-center items-center lg:mr-[15%] lg:gap-5">
        <input
          type="text"
          name="search"
          id="search"
          ref={inputRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="search snippets..."
          className="px-5 py-1 bg-black text-white border border-white/50 w-[50%] lg:w-[40%] placeholder:text-white/70 rounded-2xl"
        />
        {!showScreenSidebar && (
          <button
            className="text-white px-5 py-1 rounded-2xl bg-purple-500 whitespace-nowrap w-[30%] md:w-[20%] cursor-pointer"
            onClick={() => setIsFormOpen((prev) => !prev)}
          >
            {isFormOpen ? '- Close' : '+ Add'}
          </button>
        )}
      </div>
    </div>
  );
}

export default Header;
