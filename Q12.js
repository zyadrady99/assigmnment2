import { EventEmitter } from 'node:events';

const Event1 = new EventEmitter();

Event1.on('start', () => {
    console.log('slam 3lekom');
});

Event1.emit('start');
