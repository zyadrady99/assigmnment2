import { EventEmitter } from 'node:events';

const Event1 = new EventEmitter();

Event1.on('login', (username) => {
    console.log(`login: ${username}`);
});

Event1.emit('login', 'Ahmed');