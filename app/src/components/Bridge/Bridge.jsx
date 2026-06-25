import "./Bridge.css";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function Bridge({ page }) {
  return (
    <Page>
      <Card>

        <Title>
          {page.title}
        </Title>

        <div className="bridge-content">
          {page.text}
        </div>

      </Card>
    </Page>
  );
}