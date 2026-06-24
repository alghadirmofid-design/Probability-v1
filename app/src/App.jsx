import AppEngine from "./engine/AppEngine";
import lesson01 from "./lessons/lesson01";

export default function App() {
  return <AppEngine lesson={lesson01} />;
}