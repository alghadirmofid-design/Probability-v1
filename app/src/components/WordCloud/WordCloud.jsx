import "./WordCloud.css";

import Card from "../ui/Card";
import Page from "../ui/Page";
import Title from "../ui/Title";

export default function WordCloud({ page }) {
  const colors = [
    "#2563eb",
    "#7c3aed",
    "#db2777",
    "#0891b2",
    "#059669",
    "#ea580c",
  ];

  const rotations = [
    "-8deg",
    "0deg",
    "6deg",
    "-4deg",
    "3deg",
  ];

  return (
    <Page>
      <Card>

        <Title>
          ابر کلمات جمعی
        </Title>

        <p className="wordcloud-description">
          می‌توانی ببینی که دوستان بیشتر چه کلماتی را نوشته‌اند.
        </p>

        <div className="wordcloud-container">

          {page.words.map(([word, weight], index) => (

            <span
              key={`${word}-${index}`}
              className="wordcloud-word"
              style={{
                fontSize: `${14 + weight * 0.9}px`,
                color: colors[index % colors.length],
                transform: `rotate(${rotations[index % rotations.length]})`,
              }}
            >
              {word}
            </span>

          ))}

        </div>

      </Card>
    </Page>
  );
}