import express from 'express';

const app = express();
app.use(express.json())

const PORT = process.env.PORT || 3000;

const users = [
  { id: 1, username: "alovelace", name: "Ada Lovelace", email: "ada.lovelace@example.com" },
  { id: 2, username: "aturing", name: "Alan Turing", email: "alan.turing@example.com" },
  { id: 3, username: "ghopper", name: "Grace Hopper", email: "grace.hopper@example.com" },
  { id: 4, username: "cshannon", name: "Claude Shannon", email: "c.shannon@provider.net" },
  { id: 5, username: "kjohnson", name: "Katherine Johnson", email: "kjohnson@nasa.gov" },
  { id: 6, username: "hlamarr", name: "Hedy Lamarr", email: "hedy.lamarr@hollywood.com" },
  { id: 7, username: "mlinux", name: "Linus Torvalds", email: "linus@kernel.org" },
  { id: 8, username: "djknuth", name: "Donald Knuth", email: "knuth@stanford.edu" },
  { id: 9, username: "shamilton", name: "Margaret Hamilton", email: "m.hamilton@mit.edu" },
  { id: 10, username: "vcerf", name: "Vint Cerf", email: "vcerf@internet.org" }
];

app.get('/', (req, res) => {
    res.status(200).send({ 'message': 'Hello World' });
})

app.get('/api/users', (req, res) => {
    const {
        query: { filter, value }
    } = req;
    if (filter && value) {
        return res.status(200).send(users.filter((user) => user[filter].includes(value)))
    }
    return res.status(200).send(users);
})

app.post('/api/users', (req, res) => {
    const { body } = req;
    const { username, name, email } = body;
    const user = users.find((user) => (user.username == username) || (user.email == email));
    if (!user) {
        const newUser = { id: users[users.length-1].id+1, ...body };
        users.push(newUser);
        return res.status(201).send(newUser);
    }
    return res.send({ "message": "User exists" })
})

app.get('/api/users/:id', (req, res) => {
    const parsedId = parseInt(req.params.id);
    if (isNaN(parsedId)) {
        return res.status(400).send({ "error": "Bad request: invalid Id" });
    }
    const user = users.find((user) => user.id == parsedId);
    if (!user) {
        return res.status(404).send({ "message": "User not found" });
    }
    return res.status(200).send(user);
})

app.put('/api/users/:id', (req, res) => {
    const { body, params: { id } } = req;
    const parsedId = parseInt(id);
    if (isNaN(parsedId)) {
        return res.status(400).send({ "error": "Bad request: invalid Id" });
    }
    const userIndex = users.findIndex((user) => user.id === parsedId);
    if (userIndex === -1) {
        return res.status(404).send({ "message": "User not found" });
    }
    users[userIndex] = { id: parsedId, ...body };
    return res.status(200).send(users[userIndex]);
})

app.listen(PORT, () => {
    console.log(`Running on port ${PORT}`)
});

