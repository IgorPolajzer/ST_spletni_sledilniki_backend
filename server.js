const express = require('express');
const bodyParser = require('body-parser');
const { Sequelize, Model, DataTypes } = require('sequelize');

const server = express();
const PORT = 3000;

// Create Sequelize instance
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite'
});

// Define User model
class User extends Model {}
User.init({
  hash: DataTypes.STRING,
}, { sequelize, modelName: 'user' });

// Sync models with database
sequelize.sync();

server.use(bodyParser.urlencoded({ extended: false }));
server.use(bodyParser.json());

server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', "*");
  res.header('Access-Control-Allow-Headers', "*");
  next();
});

server.get('/', (req, res)=>{
    res.status(200);
    res.send("Welcome to root URL of Server");
});

server.get('/resolve-user', async (req, res) => {
    const data = req.query.hash;

    if (!data) {
        res.status(400);
        res.send("Bad Request: 'hash' query parameter is required");
        return;
    }

    try {
        let user = await User.findOne({ where: { hash: data } });
        console.log(user);

        if (user) {
            return res.status(200).send("true");
        }

        await User.create({ hash: data });
        return res.status(200).send("false");

    } catch (err) {
        console.error(err);
        res.status(500).send("Internal Server Error");
    }
});

server.listen(PORT, (error) =>{
    if(!error)
        console.log("Server is Successfully Running, and App is listening on port "+ PORT);
    else
        console.log("Error occurred, server can't start", error);
    }
);