const crypto = require('crypto');
const express = require('express');
const bodyParser = require('body-parser');
const { Sequelize, Model, DataTypes } = require('sequelize');

const app = express();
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

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get('/', (req, res)=>{
    res.status(200);
    res.send("Welcome to root URL of Server");
});

app.get('/save-user', async (req, res) => {
    const data = req.query.hash;

    if (!data) {
        res.status(400);
        res.send("Bad Request: 'hash' query parameter is required");
        return;
    }

    const hash = crypto.createHash('sha256').update(String(data), 'utf8').digest('hex');

    try {
        let user = await User.findOne({ where: { hash } });
        console.log(user);

        if (user) {
            return res.status(200).json({ res: "true" });
        }

        await User.create({ hash });
        return res.status(200).json({ res: "false" });

    } catch (err) {
        console.error(err);
        res.status(500).send("Internal Server Error");
    }
});

app.listen(PORT, (error) =>{
    if(!error)
        console.log("Server is Successfully Running, and App is listening on port "+ PORT);
    else
        console.log("Error occurred, server can't start", error);
    }
);