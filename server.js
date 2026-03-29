const express = require('express');
const app = express();
const port = 3000;

const API_KEY = "bank-secret-123";

const log = (req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toLocaleTimeString()}`);
    next();
}

const apiKeyMiddleware = (req, res, next) => {
    if (req.query.ApiKey === API_KEY) {
        next();
    } else {
        res.status(401).json({ error: "აკრძალულია: არასწორი გასაღები" });
    }
}

const validateTransaction = (req, res, next) => {
    req.body = req.body || {};
    const toUser = req.body.toUser;
    const amount = +req.body.amount;

    if (amount === undefined || amount <= 0) {
        return res.status(400).json({ error: "თანხა უნდა იყოს დადებითი!" });
    }

    if (!toUser) {
        return res.status(400).json({ error: "მომხმარებელი არ არის მითითებული!" });
    }

    next();
};

const transfer = (req, res) => {
    res.json({ status: "success", message: "თანხა გადარიცხულია წარმატებით!" });
};


app.use(express.json());

app.post('/transfer', log, apiKeyMiddleware, validateTransaction, transfer);

app.use((req, res) => {
    res.status(404).send("მგვერდივერ მოიძებნა 🤷‍♂️");
});

app.listen(port, () => {
    console.log("Server is running on port", port);
});