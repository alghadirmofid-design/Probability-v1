import "./WordInput.css";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function WordInput({
  page,
  value = ["", "", ""],
  onChange,
}) {
  const update = (index, text) => {
    const next = [...value];
    next[index] = text;
    onChange?.(next);
  };

  return (
    <Page>
      <Card>

        <Title>
          {page.title}
        </Title>

        <p className="wordinput-question">
          {page.question}
        </p>

        <div className="wordinput-list">

          {[0, 1, 2].map((index) => (

            <input
              key={index}
              className="wordinput-field"
              type="text"
              placeholder={`کلمه ${index + 1}`}
              value={value[index] ?? ""}
              onChange={(e) =>
                update(index, e.target.value)
              }
            />

          ))}

        </div>

      </Card>
    </Page>
  );
}