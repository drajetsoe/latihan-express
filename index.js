const express = require('express');
const app = express();

const port = 3000;

let users = [
  {
    id: 1,
    username: 'Drajet',
    email: 'contoh@gmail.com',
  },
  {
    id: 2,
    username: 'fran',
    email: 'contoh1@gmail.com',
  },
  {
    id: 3,
    username: 'setio',
    email: 'contoh2@gmail.com',
  },
];

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'hello world',
  });
});

//menampilkan semua users
app.get('/users', (req, res) => {
  res.status(200).json({
    message: 'succes',
    data: users,
  });
});

app.post('/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    username: req.body.username,
    email: req.body.email,
  };

  users.push(newUser);
  res.status(201).json({
    message: 'succes',
    data: users,
  });
});

app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const { username, email } = req.body;
  const userIndex = users.findIndex((u) => u.id == id);

  if (userIndex === -1) {
    res.status(400).json({
      message: 'user tidak ditemukan',
    });
  }

  users[userIndex] = {
    ...users[userIndex],
    username: username,
    email: email,
  };

  res.status(201).json({
    message: 'berhasil mengupdate user',
    data: users,
  });
});

app.delete('/user/:id', (req, res) => {
  try {
    const { id } = req.params;
    const userIndex = users.findIndex((u) => u.id == id);
    if (userIndex === -1) {
      res.status(400).json({
        message: 'user tidak ditemukan',
      });
    }

    users.splice(userIndex, 1);

    res.status(200).json({
      message: 'berhasil menghapus user',
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});
