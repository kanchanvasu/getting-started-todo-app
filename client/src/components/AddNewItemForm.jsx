import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

export function AddItemForm({ onNewItem }) {
    const [newItem, setNewItem] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const submitNewItem = (e) => {
        e.preventDefault();

        if (!newItem.trim()) {
            setError('Todo item cannot be empty.');
            return;
        }

        setError('');
        setSubmitting(true);

        const options = {
            method: 'POST',
            body: JSON.stringify({ name: newItem.trim() }),
            headers: { 'Content-Type': 'application/json' },
        };

        fetch('/api/items', options)
            .then((r) => r.json())
            .then((item) => {
                onNewItem(item);
                setSubmitting(false);
                setNewItem('');
            });
    };

    return (
        <Form onSubmit={submitNewItem}>
            <InputGroup className="mb-1">
                <Form.Control
                    value={newItem}
                    onChange={(e) => {
                        setNewItem(e.target.value);
                        if (error) setError('');
                    }}
                    type="text"
                    placeholder="New Item"
                    aria-label="New item"
                    isInvalid={!!error}
                />
                <Button
                    type="submit"
                    variant="success"
                    disabled={submitting}
                    className={submitting ? 'disabled' : ''}
                >
                    {submitting ? 'Adding...' : 'Add Item'}
                </Button>
                <Form.Control.Feedback type="invalid">
                    {error}
                </Form.Control.Feedback>
            </InputGroup>
        </Form>
    );
}

AddItemForm.propTypes = {
    onNewItem: PropTypes.func,
};
