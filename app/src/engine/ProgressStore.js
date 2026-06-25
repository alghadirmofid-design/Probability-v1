export default class ProgressStore {

    constructor() {

        this.answers = {};

    }

    get(pageIndex) {

        return this.answers[pageIndex];

    }

    set(pageIndex, value) {

        this.answers[pageIndex] = value;

    }

    reset() {

        this.answers = {};

    }

    export() {

        return {

            ...this.answers,

        };

    }

}