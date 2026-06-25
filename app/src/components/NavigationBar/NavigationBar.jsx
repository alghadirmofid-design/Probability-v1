import Button from "../ui/Button";
import "./NavigationBar.css";

export default function NavigationBar({
  onBack,
  onNext,
  canGoBack,
  canGoNext,
}) {
  return (
    <footer className="navigation">

      <Button
        onClick={onNext}
        disabled={!canGoNext}
      >
        ادامه
      </Button>

      <Button
        variant="secondary"
        onClick={onBack}
        disabled={!canGoBack}
      >
        بازگشت
      </Button>

    </footer>
  );
}