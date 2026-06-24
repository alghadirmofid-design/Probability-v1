import { useState } from "react";

import Hero from "../components/Hero";
import SingleChoice from "../components/SingleChoice";
import NavigationBar from "../components/NavigationBar";

export default function AppEngine({ lesson }) {
  const [pageIndex, setPageIndex] = useState(0);
  const [history, setHistory] = useState([]);

  const page = lesson.pages[pageIndex];

  function goto(index) {
    if (index < 0 || index >= lesson.pages.length) return;

    setHistory((h) => [...h, pageIndex]);
    setPageIndex(index);
  }

  function next() {
    goto(pageIndex + 1);
  }

  function back() {
    setHistory((h) => {
      if (h.length === 0) return h;

      const copy = [...h];
      const previous = copy.pop();

      setPageIndex(previous);

      return copy;
    });
  }

  const components = {
    Hero,
    SingleChoice,
  };

  const Component = components[page.component];

  return (
    <>
      {Component ? (
        <Component
          page={page}
        />
      ) : (
        <div style={{ padding: 40 }}>
          کامپوننت "{page.component}" هنوز ساخته نشده است.
        </div>
      )}

      <NavigationBar
        onBack={back}
        onNext={next}
        canGoBack={history.length > 0}
        canGoNext={pageIndex < lesson.pages.length - 1}
      />
    </>
  );
}