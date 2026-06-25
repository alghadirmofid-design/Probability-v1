import "./PeersTags.css";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function PeersTags({ page }) {
  return (
    <Page>
      <Card>

        <Title>
          {page.title}
        </Title>

        <p className="peerstags-description">
          این جمله‌ها هم درباره آینده نوشته شده‌اند.
        </p>

        <div className="peerstags-list">

          {page.tags.map((tag) => (

            <div
              key={tag}
              className="peerstags-tag"
            >
              {tag}
            </div>

          ))}

        </div>

      </Card>
    </Page>
  );
}