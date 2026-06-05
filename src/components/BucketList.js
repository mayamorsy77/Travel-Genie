import React, { useState } from "react";
import "./css/BucketList.css"; // Custom styles

const BucketList = () => {
    const [bucketList, setBucketList] = useState([]);
    const [newItem, setNewItem] = useState("");

    const addItem = () => {
        if (newItem.trim() !== "") {
            setBucketList([...bucketList, newItem]);
            setNewItem("");
        }
    };

    return (
        <div className="bucket-list-page container mt-5">
            <h2 className="bucket-list-title">My Bucket List</h2>
            <div>
                <input
                    type="text"
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    placeholder="Add a destination"
                    className="form-control custom-input"
                />
                <button onClick={addItem} className="btn custom-button mt-2">
                    Add
                </button>
            </div>
            <ul className="list-group mt-3">
                {bucketList.map((item, index) => (
                    <li key={index} className="list-group-item custom-list-item">
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BucketList;
