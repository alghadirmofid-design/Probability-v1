import "./AIHighlight.css";

import { useState } from "react";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function AIHighlight({
  page,
  text = "",
  onChange,
}) {

  const sentences = text
    .split(/\n|\.|!|؟/)
    .map((s) => s.trim())
    .filter(Boolean);

  const [selected, setSelected] = useState([]);

  const toggle = (index) => {

    const exists = selected.includes(index);

    const next = exists
      ? selected.filter((i) => i !== index)
      : [...selected, index];

    setSelected(next);

    onChange?.(next);

  };

  return (
    <Page>
      <Card>

        <Title>
          {page.title}
        </Title>

        <p className="aihighlight-description">
          روی جمله‌هایی کلیک کن که درباره چیزی هستند که هنوز رخ نداده است.
        </p>

        <div className="aihighlight-list">

          {sentences.length === 0 && (

            <div className="aihighlight-empty">
              هنوز چیزی ننوشته‌ای.
            </div>

          )}

          {sentences.map((sentence, index) => (

            <div
              key={index}
              className={
                selected.includes(index)
                  ? "sentence selected"
                  : "sentence"
              }
              onClick={() => toggle(index)}
            >
              {sentence}
            </div>

          ))}

        </div>

        <p className="aihighlight-note">
          قرار نیست پاسخ درست یا غلطی وجود داشته باشد.
          فقط ببین خودت چه جمله‌هایی درباره آینده نوشته‌ای.
        </p>

      </Card>
    </Page>
  );

}