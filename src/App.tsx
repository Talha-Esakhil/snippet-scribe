import { useEffect, useState, useRef } from 'react';
import Sidebar from './components/Sidebar';
import Form from './components/Form';
import Header from './components/Header';
import Snippet from './components/Snippet';
import Empty from './components/Empty';
import { getLanguages } from './utils/getLanguages';
import { useSnipppets } from './hooks/useSnippets';

function App() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [showScreenSidebar, setShowScreenSidebar] = useState<boolean>(false);
  const {
    data,
    setData,
    editingSnippet,
    setEditingSnippet,
    filterSnippets,
    setFilterSnippets,
    search,
    setSearch,
    errorSnippetId,
    setErrorSnippetId,
    handleEditingSnippet,
    searchWithFilter,
  } = useSnipppets();
  const [copiedId, setCopiedId] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(function () {
    const keyEvent = function (e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setIsFormOpen(false);
      }
    };

    window.addEventListener('keydown', keyEvent);
    return () => window.removeEventListener('keydown', keyEvent);
  }, []);

  useEffect(
    function () {
      localStorage.setItem('snippets', JSON.stringify(data));
    },
    [data],
  );

  useEffect(function () {
    const checkSize = function () {
      setShowScreenSidebar(window.innerWidth >= 1024 ? true : false);
    };

    window.addEventListener('resize', checkSize);
    checkSize();

    return () => window.removeEventListener('resize', checkSize);
  }, []);

  const languagesForFilter = getLanguages(data);

  return (
    <div className="w-full h-full overflow-x-hidden bg-black/80">
      {copiedId && (
        <p className="bg-gray-400 text-center rounded-sm w-50 z-10 fixed top-20 left-[50%] translate-x-[-50%]">
          copied
        </p>
      )}
      <Header
        isOpen={isOpen}
        search={search}
        setSearch={setSearch}
        inputRef={inputRef}
        isFormOpen={isFormOpen}
        setIsFormOpen={setIsFormOpen}
        setIsOpen={setIsOpen}
        showScreenSidebar={showScreenSidebar}
      />
      <div className="flex w-full h-full lg:mt-[8%] md:mt-[15%] mt-[24%] ">
        {(isOpen || showScreenSidebar) && (
          <Sidebar
            isFormOpen={isFormOpen}
            setIsFormOpen={setIsFormOpen}
            languagesForFilter={languagesForFilter ?? []}
            setFilterSnippets={setFilterSnippets}
          />
        )}
        {!isFormOpen && !editingSnippet && (
          <div className=" lg:w-[85%] w-full h-full lg:ml-[15%]">
            <div className="flex gap-5 p-5 flex-wrap justify-center w-full ">
              {searchWithFilter.length > 0 ? (
                searchWithFilter.map((snippetData) => (
                  <Snippet
                    setData={setData}
                    snippetData={snippetData}
                    setCopiedId={setCopiedId}
                    onEditingSnippet={handleEditingSnippet}
                    key={snippetData.id}
                    errorSnippetId={errorSnippetId}
                    setErrorSnippetId={setErrorSnippetId}
                  />
                ))
              ) : (
                <Empty
                  message={`${filterSnippets === 'all' ? '' : filterSnippets} Snippets`}
                />
              )}
            </div>
          </div>
        )}
        {isFormOpen && editingSnippet === null && (
          <Form
            formName={'add'}
            setIsFormOpen={setIsFormOpen}
            setData={setData}
          />
        )}
        {editingSnippet !== null && (
          <Form
            formName={'edit'}
            editingSnippet={editingSnippet}
            setEditingSnippet={setEditingSnippet}
            setData={setData}
            setErrorSnippetId={setErrorSnippetId}
          />
        )}
      </div>
    </div>
  );
}

export default App;
