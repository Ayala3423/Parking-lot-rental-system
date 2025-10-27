import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { apiService } from '../services/genericService';
import '../styles/AddParking.css';
import { useNavigate } from 'react-router-dom';
import AddTimeSlot from './AddTimeSlot';

function AddParking() {

    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [selectedFeatures, setSelectedFeatures] = useState([]);

    const [parking, setParking] = useState({
        address: '',
        description: '',
        isAllowSubReservations: false
    });

    const [imageFile, setImageFile] = useState(null);
    const [availability, setAvailability] = useState([
        {
            type: 'fixed',
            days: [],
            startTime: '',
            endTime: '',
            price: ''
        }
    ]);

    const possibleFeatures = [
        "Covered",
        "Wheelchair Accessible",
        "Security Cameras",
        "EV Charging",
        "Electric Gate"
    ];

    const handleChange = (e) => {
        setParking({ ...parking, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        setImageFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append('address', parking.address);
            formData.append('description', parking.description);
            formData.append('ownerId', user.id);
            formData.append('isAllowSubReservations', parking.isAllowSubReservations);
            if (imageFile) {
                formData.append('imageUrl', imageFile);
            }

            apiService.create('parkings', formData, (res) => {
                console.log("Parking added successfully:", res);
                const parkingId = res.id;

                apiService.create('features', selectedFeatures.map(name => ({
                    parkingId,
                    name
                })), (res) => {
                    console.log("Features saved:", res);
                }, (error) => {
                    console.error("Error saving features:", error)
                });

                apiService.create('timeSlots', availability.map(slot => ({
                    ...slot,
                    parkingId,
                    price: parseFloat(slot.price),
                })), (res) => {
                    console.log("success", res);

                    setParking({
                        address: '',
                        description: '',
                        isAllowSubReservations: false
                    });
                    setAvailability([{
                        type: 'fixed',
                        days: [],
                        startTime: '',
                        endTime: '',
                        price: ''
                    }]);
                    setImageFile(null);

                    navigate('/owner/my-parkings');

                }, (error) => {
                    console.error("Error adding timeslot:", error)
                });

            }, (error) => {
                console.error("Error adding parking:", error)
            });

        } catch (error) {
            console.error("Failed to add parking or availability", error);
        }
    };

    return (
        <form className="parking-form" onSubmit={handleSubmit}>
            <div className="parking-form-grid">
                <label>
                    Address:
                    <input type="text" name="address" value={parking.address} onChange={handleChange} required />
                </label>

                <label>
                    Description:
                    <textarea name="description" value={parking.description} onChange={handleChange} />
                </label>
            </div>

            <div className="image-upload-wrapper">
                <label htmlFor="imageUpload" className="image-upload-button">Upload Image</label>
                <input
                    type="file"
                    id="imageUpload"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleImageChange}
                />
                {imageFile && (
                    <img src={URL.createObjectURL(imageFile)} alt="Preview" className="image-preview" />
                )}
            </div>

            <div className="feature-section">
                <label>Features:</label>
                <div className="feature-options">
                    {possibleFeatures.map((feature) => (
                        <label key={feature}>
                            <input
                                type="checkbox"
                                value={feature}
                                checked={selectedFeatures.includes(feature)}
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        setSelectedFeatures([...selectedFeatures, feature]);
                                    } else {
                                        setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
                                    }
                                }}
                            />
                            {feature}
                        </label>
                    ))}
                </div>
            </div>

            <AddTimeSlot availability={availability} setAvailability={setAvailability} />

            <br /><br />
            <button type="submit">Add parking</button>
        </form>
    );
}

export default AddParking;