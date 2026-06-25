import { useState } from "react";

export default function useLesson(lesson) {

    const [currentPage, setCurrentPage] = useState(0);

    const [answers, setAnswers] = useState({});

    const page = lesson.pages[currentPage];

    const next = () => {

        if (currentPage < lesson.pages.length - 1) {

            setCurrentPage((p) => p + 1);

        }

    };

    const previous = () => {

        if (currentPage > 0) {

            setCurrentPage((p) => p - 1);

        }

    };

    const setAnswer = (value) => {

        setAnswers((old) => ({

            ...old,

            [currentPage]: value,

        }));

    };

    return {

        lesson,

        page,

        currentPage,

        answers,

        answer: answers[currentPage],

        setAnswer,

        next,

        previous,

    };

}