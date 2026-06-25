import "./Reflection.css";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function Reflection({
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

        <p className="reflection-question">
          {page.question}
        </p>

        <textarea
          className="reflection-textarea"
          value={value}
          placeholder="بنویس..."
          onChange={(e) => onChange?.(e.target.value)}
        />

      </Card>
    </Page>
  );
}