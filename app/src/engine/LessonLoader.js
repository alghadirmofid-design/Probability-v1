export default class LessonLoader {

    constructor(lesson) {

        this.lesson = lesson;

    }

    get pages() {

        return this.lesson.pages || [];

    }

    getPage(index) {

        return this.pages[index];

    }

    get length() {

        return this.pages.length;

    }

    hasNext(index) {

        return index < this.length - 1;

    }

    hasPrevious(index) {

        return index > 0;

    }

}