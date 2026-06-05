import React, { useState } from "react";
import "./css/ItineraryPlanner.css"; // Import custom styles

const ItineraryPlanner = () => {
    const [itinerary, setItinerary] = useState([]);
    const [day, setDay] = useState("");
    const [activity, setActivity] = useState("");

    const addActivity = () => {
        if (day.trim() && activity.trim()) {
            setItinerary([...itinerary, { day, activity }]);
            setDay("");
            setActivity("");
        }
    };

    return (
        <div className="itinerary-planner-page container mt-5">
            <h2 className="itinerary-title">Itinerary Planner</h2>
            <div>
                <input
                    type="text"
                    placeholder="Day (e.g., Day 1)"
                    className="form-control custom-input"
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Activity"
                    className="form-control custom-input mt-2"
                    value={activity}
                    onChange={(e) => setActivity(e.target.value)}
                />
                <button onClick={addActivity} className="btn custom-button mt-2">
                    Add Activity
                </button>
            </div>
            <ul className="list-group mt-3">
                {itinerary.map((item, index) => (
                    <li key={index} className="list-group-item custom-list-item">
                        {item.day}: {item.activity}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ItineraryPlanner;
