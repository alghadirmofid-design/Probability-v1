import "./ShowResults.css";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function ShowResults({ page }) {
  return (
    <Page>
      <Card>

        <Title>
          {page.title}
        </Title>

        <p className="results-description">
          این نمودار فقط برای دیدن تنوع نگاه‌ها است.
        </p>

        <div className="results-list">

          {page.items.map(([label, value]) => (

            <div
              key={label}
              className="result-row"
            >

              <div className="result-label">
                {label}
              </div>

              <div className="result-bar">

                <div
                  className="result-fill"
                  style={{
                    width: `${value}%`,
                  }}
                />

              </div>

              <div className="result-value">
                {value}%
              </div>

            </div>

          ))}

        </div>

      </Card>
    </Page>
  );
}