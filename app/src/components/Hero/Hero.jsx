import "./Hero.css";

export default function Hero({
  page,
  onNext,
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

        <div className="hero__actions">

          <button
            className="hero__button hero__button--secondary"
            onClick={onBack}
          >
            بازگشت
          </button>

          <button
            className="hero__button"
            onClick={onNext}
          >
            {page.button}
          </button>

        </div>

      </section>
    </main>
  );
}