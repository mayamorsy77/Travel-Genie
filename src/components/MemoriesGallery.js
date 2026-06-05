import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; 
import "./css/MemoriesGallery.css"; 

const MemoriesGallery = () => {
  // Static list of photos (admin-added photos)
  const adminPhotos = [
    "https://via.placeholder.com/150?text=Admin+Photo+1",
    "https://via.placeholder.com/150?text=Admin+Photo+2",
    "https://via.placeholder.com/150?text=Admin+Photo+3",
  ];

  // State to hold user-uploaded photos
  const [userPhotos, setUserPhotos] = useState([]);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file)); // Convert files to local URLs
    setUserPhotos([...userPhotos, ...urls]); // Add uploaded photos to userPhotos state
  };

  return (
    <div className="container mt-5 memories-gallery-page">
      <h2 className="text-center mb-4">Memories Gallery</h2>

      {/* Upload Button for Users */}
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleUpload}
        className="form-control mb-3 custom-upload-input"
      />

      {/* Admin Photos */}
      <h3>Admin Photos</h3>
      <div className="row">
        {adminPhotos.map((url, index) => (
          <div key={index} className="col-md-3 mb-3">
            <img
              src={url}
              alt={`Admin Memory ${index + 1}`}
              className="img-fluid memory-image animate__animated animate__fadeInUp"
            />
          </div>
        ))}
      </div>

      {/* User Photos */}
      {userPhotos.length > 0 && (
        <>
          <h3>User Uploaded Photos</h3>
          <div className="row">
            {userPhotos.map((url, index) => (
              <div key={index} className="col-md-3 mb-3">
                <img
                  src={url}
                  alt={`User Memory ${index + 1}`}
                  className="img-fluid memory-image animate__animated animate__fadeInUp"
                />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MemoriesGallery;

