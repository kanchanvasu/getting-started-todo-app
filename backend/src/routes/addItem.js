const db = require('../persistence');
const { v4: uuid } = require('uuid');

module.exports = async (req, res) => {
    const name = req.body.name && req.body.name.trim();

    if (!name) {
        return res.status(400).json({ error: 'Todo item cannot be empty.' });
    }

    const item = {
        id: uuid(),
        name,
        completed: false,
    };

    await db.storeItem(item);
    res.send(item);
};
