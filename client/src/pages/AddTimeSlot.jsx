import React from 'react';
import '../styles/AddTimeSlot.css'

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function AddTimeSlot({ availability, setAvailability }) {

    if (!Array.isArray(availability)) {
        console.error('Availability is not an array', availability);
        return <div>Error loading availability</div>;
    }

    const handleAvailabilityChange = (index, field, value) => {
        const updated = [...availability];
        updated[index][field] = value;
        setAvailability(updated);
    };

    const toggleDay = (index, day) => {
        const updated = [...availability];
        const days = updated[index].days;
        updated[index].days = days.includes(day)
            ? days.filter(d => d !== day)
            : [...days, day];
        setAvailability(updated);
    };

    const addAvailability = () => {
        setAvailability([
            ...availability,
            { type: 'fixed', days: [], startTime: '', endTime: '', price: '' }
        ]);
    };

    const removeAvailability = (index) => {
        const updated = [...availability];
        updated.splice(index, 1);
        setAvailability(updated);
    };

    return (
        <div>
            <h3>Parking Availability:</h3>
            {availability?.map((slot, index) => (
                <div key={index} className="availability-slot">
                    <label>
                        Availability Type:
                        <select
                            value={slot.type}
                            onChange={(e) => handleAvailabilityChange(index, 'type', e.target.value)}
                        >
                            <option value="fixed">Fixed</option>
                            <option value="temporary">Temporary</option>
                        </select>
                    </label>

                    {slot.type === 'temporary' && (
                        <>
                            <label>
                                Start Date:
                                <input
                                    type="date"
                                    value={slot.startDate || ''}
                                    onChange={(e) => handleAvailabilityChange(index, 'startDate', e.target.value)}
                                    required
                                />
                            </label>
                            <label>
                                End Date:
                                <input
                                    type="date"
                                    value={slot.endDate || ''}
                                    onChange={(e) => handleAvailabilityChange(index, 'endDate', e.target.value)}
                                    required
                                />
                            </label>
                        </>
                    )}

                    <div className="days-checkboxes">
                        {weekdays.map(day => (
                            <label key={day}>
                                <input
                                    type="checkbox"
                                    checked={slot.days.includes(day)}
                                    onChange={() => toggleDay(index, day)}
                                />
                                {day}
                            </label>
                        ))}
                    </div>

                    <label>
                        Start Time:
                        <input
                            type="time"
                            value={slot.startTime}
                            onChange={(e) => handleAvailabilityChange(index, 'startTime', e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        End Time:
                        <input
                            type="time"
                            value={slot.endTime}
                            onChange={(e) => handleAvailabilityChange(index, 'endTime', e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Price (₪):
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={slot.price}
                            onChange={(e) => handleAvailabilityChange(index, 'price', e.target.value)}
                            required
                        />
                    </label>

                    {availability.length > 1 && (
                        <button type="button" onClick={() => removeAvailability(index)}>Remove</button>
                    )}
                </div>
            ))}

            <button type="button" onClick={addAvailability}>+ Add Time Slot</button>
        </div>
    );
}
