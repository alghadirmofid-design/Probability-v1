import { useState } from "react";

import Hero from "../components/Hero";
import SingleChoice from "../components/SingleChoice";
import NavigationBar from "../components/NavigationBar";

export default function AppEngine({ lesson }) {
  const [pageIndex, setPageIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState(null);

  const page = lesson.pages[pageIndex];

  function goto(index) {
    if (index < 0 || index >= lesson.pages.length) return;

    setHistory((h) => [...h, pageIndex]);
    setPageIndex(index);

    setSelected(null);
  }

  function next() {
    goto(pageIndex + 1);
  }

  function back() {
    if (history.length === 0) return;

    const copy = [...history];
    const previous = copy.pop();

    setHistory(copy);
    setPageIndex(previous);

    setSelected(null);
  }

  const components = {
    Hero,
    SingleChoice,
  };

  const Component = components[page.component];

  return (
    <div className="app">
      <main className="app__content">
        {Component ? (
          <Component
            page={page}
            selected={selected}
            onSelect={setSelected}
          />
        ) : (
          <div style={{ padding: 40 }}>
            کامپوننت "{page.component}" هنوز ساخته نشده است.
          </div>
        )}
      </main>

      <NavigationBar
        onBack={back}
        onNext={next}
        canGoBack={history.length > 0}
        canGoNext={pageIndex < lesson.pages.length - 1}
      />
    </div>
  );
}