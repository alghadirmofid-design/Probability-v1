import "./Reading.css";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function Reading({ page }) {
  return (
    <Page>
      <Card>
        <Title>{page.title}</Title>

        <div className="reading-content">
          {page.text}
        </div>
      </Card>
    </Page>
  );
}