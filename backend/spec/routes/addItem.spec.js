const db = require('../../src/persistence');
const addItem = require('../../src/routes/addItem');
const { v4: uuid } = require('uuid');

jest.mock('uuid', () => ({ v4: jest.fn() }));

jest.mock('../../src/persistence', () => ({
    removeItem: jest.fn(),
    storeItem: jest.fn(),
    getItem: jest.fn(),
}));

test('it stores item correctly', async () => {
    const id = 'something-not-a-uuid';
    const name = 'A sample item';
    const req = { body: { name } };
    const res = { send: jest.fn() };

    uuid.mockReturnValue(id);

    await addItem(req, res);

    const expectedItem = { id, name, completed: false };

    expect(db.storeItem.mock.calls.length).toBe(1);
    expect(db.storeItem.mock.calls[0][0]).toEqual(expectedItem);
    expect(res.send.mock.calls[0].length).toBe(1);
    expect(res.send.mock.calls[0][0]).toEqual(expectedItem);
});

test('it trims whitespace from item name', async () => {
    db.storeItem.mockClear();
    const id = 'something-not-a-uuid';
    const req = { body: { name: '  trimmed  ' } };
    const res = { send: jest.fn() };

    uuid.mockReturnValue(id);

    await addItem(req, res);

    const expectedItem = { id, name: 'trimmed', completed: false };

    expect(db.storeItem.mock.calls[0][0]).toEqual(expectedItem);
    expect(res.send.mock.calls[0][0]).toEqual(expectedItem);
});

test('it rejects empty item name', async () => {
    db.storeItem.mockClear();
    const req = { body: { name: '' } };
    const res = { send: jest.fn(), status: jest.fn(), json: jest.fn() };
    res.status.mockReturnValue(res);

    await addItem(req, res);

    expect(db.storeItem.mock.calls.length).toBe(0);
    expect(res.status.mock.calls[0][0]).toBe(400);
    expect(res.json.mock.calls[0][0]).toEqual({ error: 'Todo item cannot be empty.' });
});

test('it rejects whitespace-only item name', async () => {
    db.storeItem.mockClear();
    const req = { body: { name: '   ' } };
    const res = { send: jest.fn(), status: jest.fn(), json: jest.fn() };
    res.status.mockReturnValue(res);

    await addItem(req, res);

    expect(db.storeItem.mock.calls.length).toBe(0);
    expect(res.status.mock.calls[0][0]).toBe(400);
    expect(res.json.mock.calls[0][0]).toEqual({ error: 'Todo item cannot be empty.' });
});
