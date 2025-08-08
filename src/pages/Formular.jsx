import React, { useState } from 'react';

function Formular() {
    const [formData, setFormData] = useState({
        vorname: '',
        nachname: '',
        abteilung: '',
        firma: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch('https://wiwa.uni-trier.de/personenapi/createperson', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert('Person erfolgreich angelegt!');
                setFormData({
                    vorname: '',
                    nachname: '',
                    abteilung: '',
                    firma: ''
                });
            } else {
                alert('Fehler beim Anlegen der Person');
            }
        } catch (error) {
            console.error('Fehler:', error);
            alert('Netzwerkfehler beim Senden der Daten');
        }
    };

    return (
        <div className="card shadow m-auto" style={{ maxWidth: '30rem' }}>
            <div className="card-header">
                <h2>Formular für Personen</h2>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="vorname" className="form-label">Vorname</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            id="vorname" 
                            name="vorname" 
                            placeholder="Max"
                            value={formData.vorname}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="nachname" className="form-label">Nachname</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            id="nachname" 
                            name="nachname" 
                            placeholder="Mustermann"
                            value={formData.nachname}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="abteilung" className="form-label">Abteilung</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            id="abteilung" 
                            name="abteilung" 
                            placeholder="Marketing"
                            value={formData.abteilung}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="firma" className="form-label">Firma</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            id="firma" 
                            name="firma" 
                            placeholder="Beispiel GmbH"
                            value={formData.firma}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Speichern</button>
                </form>
            </div>
        </div>
    );
}

export default Formular;