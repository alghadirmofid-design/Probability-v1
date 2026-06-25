import Page from "../ui/Page";
import Card from "../ui/Card";
import Title from "../ui/Title";
import Text from "../ui/Text";

import "./SingleChoice.css";

export default function SingleChoice({
  page,
  selected = null,
  onSelect = () => {},
}) {
  return (
    <Page>
      <Card>

        <Title>{page.title}</Title>

        <Text>{page.text}</Text>

        <div className="single-choice__options">
          {page.options.map((option, index) => (
            <button
              key={index}
              type="button"
              className={`single-choice__option ${
                selected === index ? "single-choice__option--selected" : ""
              }`}
              onClick={() => onSelect(index)}
            >
              {option}
            </button>
          ))}
        </div>

      </Card>
    </Page>
  );
}