import RenderPage from "./renderPage";

export default function LessonPlayer({

    lesson,

    controller,

}) {

    return (

        <RenderPage

            page={controller.page}

            value={controller.answer}

            text={controller.answers[3] || ""}

            onChange={controller.setAnswer}

            lesson={lesson}

        />

    );

}