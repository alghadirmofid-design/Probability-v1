import "./FreeWriting.css";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function FreeWriting({
  page,
  value = "",
  onChange,
}) {
  return (
    <Page>
      <Card>

        <Title>
          {page.title}
        </Title>

        <p className="freewriting-question">
          {page.question}
        </p>

        <textarea
          className="freewriting-textarea"
          value={value}
          placeholder="بنویس..."
          onChange={(e) => onChange?.(e.target.value)}
        />

      </Card>
    </Page>
  );
}