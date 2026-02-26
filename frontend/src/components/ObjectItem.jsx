import React, {useState,useEffect} from "react";
import ObjectForm from "./ObjectForm";

const ObjectItem=({initialData,onDelete,onEdit})=>{
    const [obj,setObj]=useState(initialData);
    const [editing,setEditing]=useState(false);
    if(editing){
        return <ObjectForm
        initialData={initialData}
        onCancel={()=>setEditing(false)}
        onSubmit={(e)=>{
            setEditing(false);
            onEdit(e);
            setObj(e);
        }}/>
    }
    if(obj===null){
        return null;
    }
    return <div key={obj.id} className="object-item">
                        <img
                            src={obj.imageURL ?? "/images/default.jpg"}
                            alt={obj.name}
                            className="object-image" />
                        <div className="object-content">
                            <h3>{obj.name}</h3>
                            {
                            (onEdit!==undefined) && 
                            <img alt="delete" className="editObjectButton" src="/images/edit-icon.svg" onClick={()=>setEditing(true)}
                            />}
                            {
                            (onDelete!==undefined) && 
                            <img alt="delete" className="deleteObjectButton" src="/images/delete-icon.svg" onClick={()=>{onDelete(obj);setObj(null);}}
                            />}
                            <span className="object-type"> {obj.type}</span>
                            {obj.description !== undefined && <p>{obj.description}</p>}
                        </div>
                    </div>
};

export default ObjectItem;