//~ Assignment 4 ~//

// **** PART 1: CRUD Operations Using Express.js **** //

const path = require("node:path");
const fs = require("node:fs");
const express = require("express");
const app = express();
const port = 5000;

app.use(express.json());

function readUsers() {
  try {
    const data = fs.readFileSync(path.resolve("./users.json"), {
      encoding: "utf-8",
    });
    return data != "" ? JSON.parse(data) : [];
  } catch (error) {
    return error;
  }
}

function writeUsers(absPath, data) {
  try {
    fs.writeFileSync(absPath, data);
  } catch (error) {
    return error;
  }
}

//* 1.
app.post("/users", (req, res, next) => {
  const users = readUsers();
  let newUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    name: req.body.name,
    email: req.body.email,
    age: req.body.age,
  };
  let userExists = users.find((user) => {
    return user.email == newUser.email;
  });
  if (userExists) {
    return res.status(409).json({ message: "user email already exists!" });
  }
  users.push(newUser);
  writeUsers(path.resolve("./users.json"), JSON.stringify(users));
  return res.status(201).json({ message: "done", users });
});

//* 2.
app.patch("/users/:id", (req, res, next) => {
  const users = readUsers();
  const updatedData = req.body;
  const userId = Number(req.params.id);
  if (isNaN(userId)) {
    return res.status(400).json({ message: "user id must be a number!" });
  }
  const updatedUser = users.find((user) => {
    return user.id == userId;
  });

  if (!updatedUser) {
    return res.status(404).json({ message: "user not found!" });
  } else {
    if (updatedData.name !== undefined) {
      updatedUser.name = updatedData.name;
    }

    if (
      updatedData.email &&
      users.some(
        (user) => user.email === updatedData.email && user.id != userId,
      )
    ) {
      return res.status(409).json({
        message: "User email already exists!",
      });
    }
    if (updatedData.email !== undefined) {
      updatedUser.email = updatedData.email;
    }

    if (updatedData.age !== undefined) {
      updatedUser.age = updatedData.age;
    }

    writeUsers(path.resolve("./users.json"), JSON.stringify(users));
    return res.status(200).json({
      message: "done",
      updatedUser,
    });
  }
});

//* 3.
app.delete("/users/:id", (req, res, next) => {
  const users = readUsers();
  const userId = Number(req.params.id);
  if (isNaN(userId)) {
    return res.status(400).json({ message: "user id must be a number!" });
  }
  let userIndex = users.findIndex((user) => {
    return user.id == userId;
  });
  if (userIndex == -1) {
    return res.status(404).json({ message: "user not found!" });
  }
  users.splice(userIndex, 1);
  writeUsers(path.resolve("./users.json"), JSON.stringify(users));
  return res.status(200).json({
    message: "done",
    users,
  });
});

//* 4.
app.get("/users/getByName", (req, res, next) => {
  const users = readUsers();
  const userName = req.query.name;
  if (!userName) {
    return res.status(400).json({
      message: "Name query param is required!",
    });
  }
  let user = users.find((user) => {
    return user.name.toLowerCase() == userName.toLowerCase();
  });
  if (!user) {
    return res.status(404).json({ message: "user not found!" });
  }
  return res.status(200).json({
    message: "done",
    user,
  });
});

//* 5.
app.get("/users", (req, res, next) => {
  const users = readUsers();
  if (users.length == 0) {
    return res.status(404).json({ message: "no users found!" });
  }
  return res.status(200).json({ message: "done", users });
});

//* 6.
app.get("/users/filter", (req, res, next) => {
  const users = readUsers();
  const minAge = Number(req.query.minAge);
  if (!minAge) {
    return res.status(400).json({
      message: "minAge query param is required and must be a number!",
    });
  }
  let usersGreaterThanOrEqual25 = users.filter((user) => {
    return user.age >= minAge;
  });
  if (usersGreaterThanOrEqual25.length > 0) {
    return res.status(200).json({
      message: "done",
      usersGreaterThanOrEqual25,
    });
  }
  return res.status(404).json({
    message: `no users found with age greater than or equal ${minAge}!`,
  });
});

//* 7.
app.get("/users/:id", (req, res, next) => {
  const users = readUsers();
  const userId = Number(req.params.id);
  if (isNaN(userId)) {
    return res.status(400).json({ message: "user id must be a number!" });
  }
  let user = users.find((user) => {
    return user.id == userId;
  });
  if (!user) {
    return res.status(404).json({ message: "user not found!" });
  }
  return res.status(200).json({ message: "done", user });
});

app.use("{/*demo}", (req, res, next) => {
  return res.status(404).json({ message: "404 page not found!" });
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});

//? ****************************************************** ?//
//? ****************************************************** ?//

// **** PART 2: ERD Diagram **** //
// => Part 2 folder //
