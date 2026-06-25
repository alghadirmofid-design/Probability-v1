export default class Analytics {

    constructor() {

        this.events = [];

    }

    track(name, payload = {}) {

        this.events.push({

            name,

            payload,

            timestamp: Date.now(),

        });

    }

    export() {

        return [...this.events];

    }

    clear() {

        this.events = [];

    }

}