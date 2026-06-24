import "./SingleChoice.css";

export default function SingleChoice({
  page,
  onSelect,
  onBack,
}) {
  return (
    <main className="hero">
      <section className="hero__card">

        <h1 className="hero__title">
          {page.title}
        </h1>

        <p className="hero__text">
          {page.text}
        </p>

        <div className="single-choice">

          {page.options.map((option) => (
            <button
              key={option}
              className="choice-button"
              onClick={() => onSelect(option)}
            >
              {option}
            </button>
          ))}

        </div>

        <div className="hero__actions">

          <button
            className="hero__button hero__button--secondary"
            onClick={onBack}
          >
            بازگشت
          </button>

        </div>

      </section>
    </main>
  );
}