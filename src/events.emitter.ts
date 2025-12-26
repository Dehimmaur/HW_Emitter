import EventEmitter from "events";

export const emitter = new EventEmitter();
emitter.on("userCreated", () => {
    console.log("userCreated");
})

emitter.on("userDeleted", () => {
    console.log("userDeleted");
})

emitter.on("userUpdated", () => {
    console.log("userUpdated");
})




