import React, { useState } from 'react';

const ObjectForm = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        id:initialData.id,
        name: initialData?.name || '',
        type: initialData?.type || '',
        description: initialData?.description || '',
        imageURL: initialData?.imageURL || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        
    };
    return (
        <form onSubmit={handleSubmit} className='newObjectForm'>
            <div>
                <label>Object name</label>
                <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label>Object type</label>
                <input
                    type="text"
                    name="type"
                    required
                    value={formData.type}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label>Description</label>
                <textarea
                    name="description"
                    required
                    value={formData.description}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label>Image URL</label>
                <input
                    type="text"
                    name="imageURL"
                    required
                    value={formData.imageURL}
                    onChange={handleChange}
                />
            </div>
            <div>
                <button
                    type="submit"
                >
                    Save
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default ObjectForm;