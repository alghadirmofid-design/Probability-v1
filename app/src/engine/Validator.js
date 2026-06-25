export default class Validator {

    validate(page, answer) {

        switch (page.type) {

            case "freeWriting":

            case "reflection":

                return (
                    typeof answer === "string" &&
                    answer.trim().length > 0
                );

            case "wordInput":

                return (
                    Array.isArray(answer) &&
                    answer.every(word => word.trim() !== "")
                );

            case "addWord":

                return (
                    typeof answer === "string" &&
                    answer.trim().length > 0
                );

            default:

                return true;

        }

    }

}