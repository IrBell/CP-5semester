import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import LoginForm from "../components/LoginForm";
import { getObjects, addObject, deleteObject, updateObject } from "../utils/objects";
import ObjectList from "../components/ObjectList";
import ObjectForm from "../components/ObjectForm";

const AdminPage = () => {
    const [currentUser, setCurrentUser] = useState({ usernama: 'admin' });
    const [showLogin, setShowLogin] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [update, setUpdate] = useState({ value: false });
    useEffect(() => { console.log('tr') }, [update.value]);
    const UpdatedObjectList=()=>{
        return <ObjectList
                isUpdated={update}
                onDelete={handleDeleteObject}
                onEdit={handleUpdateObject}
            />
    }
    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (token) {
            setCurrentUser({ username: 'admin' });
            setShowLogin(false);
        }
        else {
            setShowLogin(true);
        }
    }, []);
    const handleAddObject = async (newObject) => {
        try {
            const response = await addObject(newObject);
            if (!response.ok) {
                throw new Error('Failed to add object');
            }
            const createdObject = await response.json();
            console.log(`Object created ${JSON.stringify(createdObject)}`)
            setShowAddForm(false);
            //setUpdate({ value: !update.value });
        }
        catch (error) {
            console.error(error);
        }
    };
    const handleDeleteObject = async (deletingObject, loadObjectsList = undefined) => {
        console.log(deletingObject)
        try {
            const response = await deleteObject(deletingObject)
            if (!response.ok) {
                throw new Error('Failed to delete object');
            }
            console.log(`Object deleted ${JSON.stringify(deletingObject)}`);
            if (loadObjectsList) {
                loadObjectsList();
            }
        }
        catch (error) {
            console.error(error);
        }
    };
    const handleUpdateObject = async (updatingObject, loadObjectsList = undefined) => {
        console.log(updatingObject)
        try {
            const response = await updateObject(updatingObject)
            if (!response.ok) {
                throw new Error('Failed to update object');
            }
            console.log(`Object updated ${JSON.stringify(updatingObject)}`);
            if (loadObjectsList) {
                loadObjectsList();
            }
        }
        catch (error) {
            console.error(error);
        }
    };
    const handleLogin = (userData) => {
        setCurrentUser(userData);
        setShowLogin(false);
    }
    const handleLogout = () => {
        localStorage.removeItem('authToken');
        setCurrentUser(null);
        setShowLogin(true);
    };
    if (showLogin) {
        return (
            <div>
                <LoginForm onLogin={handleLogin} />
            </div>
        );
    }
    return (
        <div style={{ padding: '20px' }}>
            <Header currentUser={currentUser} onLogout={handleLogout} />
            <h1>
                Admin panel
            </h1>
            <p>Welcome!</p>
            <div>
                <button
                    className={showAddForm ? 'cancelButton' : 'addNewObjectButton'}
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    {showAddForm ? 'Cancel' : 'Add new object'}
                </button>
            </div>
            {
                showAddForm &&
                <div>
                    <h3>Add new Object</h3>
                    <ObjectForm
                        initialData={{}}
                        onSubmit={handleAddObject}
                        onCancel={() => setShowAddForm(false)}
                    />
                </div>
            }
            {<UpdatedObjectList/>}
        </div>
    );
};
export default AdminPage;