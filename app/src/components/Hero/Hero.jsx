import Page from "../ui/Page";
import Card from "../ui/Card";
import Title from "../ui/Title";
import Text from "../ui/Text";
import "./Hero.css";



export default function Hero({ page }) {
  return (
    <Page>

      <Card>

        <Title>{page.title}</Title>

        <Text>{page.text}</Text>

      </Card>

    </Page>
  );
}