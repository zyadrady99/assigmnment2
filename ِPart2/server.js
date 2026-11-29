
import http from 'node:http';
import fs from 'node:fs';

const server = http.createServer((req, res) => {

    if (req.method === 'POST' && req.url === '/user') {

        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', () => {

            const newUser = JSON.parse(body);

            const users = JSON.parse(fs.readFileSync('./user.json', 'utf8'));

            for (const id in users) {
                if (users[id].email === newUser.email) {
                    res.end(JSON.stringify({
                        message: 'Email already exists.'
                    }));
                    return;
                }
            }

            const id = Date.now();

            users[id] = {
                id: id,
                name: newUser.name,
                age: newUser.age,
                email: newUser.email
            };

            fs.writeFileSync('./user.json', JSON.stringify(users, null, 2));

            res.end(JSON.stringify({
                message: 'User added successfully.'
            }));

        });

    }

    if (req.method === 'PATCH' && req.url.startsWith('/user/')) {

        const id = req.url.split('/')[2];

        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', () => {

            const users = JSON.parse(fs.readFileSync('./user.json', 'utf8'));

            if (!users[id]) {
                res.end(JSON.stringify({
                    message: 'User ID not found.'
                }));
                return;
            }

            const updatedData = JSON.parse(body);

            if (updatedData.name !== undefined) {
                users[id].name = updatedData.name;
            }

            if (updatedData.age !== undefined) {
                users[id].age = updatedData.age;
            }

            if (updatedData.email !== undefined) {
                users[id].email = updatedData.email;
            }

            fs.writeFileSync('./user.json', JSON.stringify(users, null, 2));

            res.end(JSON.stringify({
                message: 'User updated successfully.'
            }));

        });

    }

    if (req.method === 'DELETE' && req.url.startsWith('/user/')) {

        const id = req.url.split('/')[2];

        const users = JSON.parse(fs.readFileSync('./user.json', 'utf8'));

        if (!users[id]) {
            res.end(JSON.stringify({
                message: 'User ID not found.'
            }));
            return;
        }

        delete users[id];

        fs.writeFileSync('./user.json', JSON.stringify(users, null, 2));

        res.end(JSON.stringify({
            message: 'User deleted successfully.'
        }));

    }

    if (req.method === 'GET' && req.url === '/user') {

        const users = JSON.parse(fs.readFileSync('./user.json', 'utf8'));

        res.end(JSON.stringify(users));

    }

    if (req.method === 'GET' && req.url.startsWith('/user/')) {

        const id = req.url.split('/')[2];

        const users = JSON.parse(fs.readFileSync('./user.json', 'utf8'));

        if (!users[id]) {
            res.end(JSON.stringify({
                message: 'User ID not found.'
            }));
            return;
        }

        res.end(JSON.stringify(users[id]));

    }


});

server.listen(3000, () => {
    console.log('Server is running');
});
