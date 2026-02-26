import React, { useState, useEffect } from "react";
import { getObjects } from "../utils/objects";
import ObjectItem from "./ObjectItem";

const ObjectList = ({ onDelete = undefined, onEdit = undefined ,isUpdated={value:undefined}}) => {
    const [objects, setObjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [update,setUpdate]=useState(isUpdated);

    const fetchData = async () => {
        try {
            const data = await getObjects();
            setObjects(data);
            setLoading(false);
        }
        catch (error) {
            console.error('Error fetching objects: ', error);
            setError(error.message);
            setLoading(false);
        }
    };
    useEffect(() => {
        console.log('update trigger')
        fetchData();
    }, [update.value==true]);
    if (loading) {
        return <div className="loading">Loading...</div>
    }
    if (error) {
        return <div className="error">Error: {error}</div>
    }
    return (
        <div className="object-container">
            <h1>Справочник астрономических объектов</h1>
            <div className="objects-list">
                {objects.map(obj => {
                    return <ObjectItem
                        initialData={obj}
                        onDelete={onDelete?(o) => onDelete(o):undefined}
                        onEdit={onEdit?(o) => onEdit(o):undefined}
                    />
                })
                }

            </div>
            {objects.length === 0 && <p>No objects to display.</p>}
        </div>
    );
};
export default ObjectList;