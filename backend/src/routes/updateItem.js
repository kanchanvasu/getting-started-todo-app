const db = require('../persistence');

module.exports = async (req, res) => {
    await db.updateItem(req.params.id, {
        name: req.body.name,
        completed: req.body.completed,
        dueDate: req.body.dueDate || null,
    });
    const item = await db.getItem(req.params.id);
    res.send(item);
};
