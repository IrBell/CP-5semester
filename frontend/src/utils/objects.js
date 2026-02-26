const mainAddress = 'http://localhost:8080';
export const getObjects = async () => {
    const response = await fetch(mainAddress + '/api/objects');
    if (!response.ok) {
        throw new Error(`Fetching objects Error: ${response.status}`)
    }
    return await response.json();
};
export const addObject = async (newObject) => {
    const response = await fetch(mainAddress + '/api/objects',
        {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newObject),
        }
    );

    return response;
};
export const deleteObject = async (deletingObject) => {
    const response = await fetch(mainAddress + `/api/objects/${deletingObject.id}`,
        {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json',
            },
        }
    );

    return response;
};
export const updateObject = async (updatingObject) => {
    const response = await fetch(mainAddress + `/api/objects/${updatingObject.id}`,
        {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
            },
            body:JSON.stringify(updatingObject)
        }
    );

    return response;
};
