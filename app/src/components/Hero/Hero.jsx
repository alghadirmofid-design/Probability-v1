import Card from "../ui/Card";
import "./Hero.css";

export default function Hero({ page }) {
  return (
    <Card>

      <h1 className="hero__title">
        {page.title}
      </h1>

      <p className="hero__text">
        {page.text}
      </p>

    </Card>
  );
}