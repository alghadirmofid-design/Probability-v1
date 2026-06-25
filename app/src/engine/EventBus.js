export default class EventBus {

    constructor() {

        this.listeners = {};

    }

    on(event, callback) {

        if (!this.listeners[event]) {

            this.listeners[event] = [];

        }

        this.listeners[event].push(callback);

    }

    emit(event, payload) {

        (this.listeners[event] || [])

            .forEach(callback => callback(payload));

    }

    off(event, callback) {

        this.listeners[event] =

            (this.listeners[event] || [])

            .filter(item => item !== callback);

    }

}