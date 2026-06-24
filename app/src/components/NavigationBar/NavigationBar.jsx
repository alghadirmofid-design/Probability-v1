import "./NavigationBar.css";

export default function NavigationBar({
  onBack,
  onNext,
  canGoBack,
  canGoNext,
}) {
  return (
    <footer className="navigation">

      <button
        className="navigation__button navigation__button--secondary"
        onClick={onBack}
        disabled={!canGoBack}
      >
        بازگشت
      </button>

      <button
        className="navigation__button"
        onClick={onNext}
        disabled={!canGoNext}
      >
        ادامه
      </button>

    </footer>
  );
}