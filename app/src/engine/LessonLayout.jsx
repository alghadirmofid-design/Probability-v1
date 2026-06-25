import NavigationBar
from "../components/NavigationBar";

export default function LessonLayout({

    children,

    controller,

}) {

    return (

        <>

            {children}

            <NavigationBar

                current={controller.currentPage + 1}

                total={controller.lesson.pages.length}

                onPrevious={controller.previous}

                onNext={controller.next}

            />

        </>

    );

}