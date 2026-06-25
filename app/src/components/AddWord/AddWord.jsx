import "./AddWord.css";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function AddWord({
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

        <p className="addword-question">
          {page.question}
        </p>

        <input
          className="addword-input"
          type="text"
          placeholder="کلمه چهارم"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        />

      </Card>
    </Page>
  );
}