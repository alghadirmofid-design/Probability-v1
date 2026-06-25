export default class SessionStore {

    constructor() {

        this.startedAt = Date.now();

        this.finishedAt = null;

    }

    finish() {

        this.finishedAt = Date.now();

    }

    get duration() {

        if (!this.finishedAt) {

            return null;

        }

        return this.finishedAt - this.startedAt;

    }

}