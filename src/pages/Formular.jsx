import React from 'react';

function Formular() {
    return (
        <div className="card shadow" style={{ maxWidth: '30rem' }}>
            <div className="card-header">
                <h2>Formular für Personen</h2>
            </div>
            <div className="card-body">
                <form>
                    <div className="mb-3">
                        <label htmlFor="vorname" className="form-label">Vorname</label>
                        <input type="text" className="form-control" id="vorname" name="vorname" placeholder="Max" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="nachname" className="form-label">Nachname</label>
                        <input type="text" className="form-control" id="nachname" name="nachname" placeholder="Mustermann" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="abteilung" className="form-label">Abteilung</label>
                        <input type="text" className="form-control" id="abteilung" name="abteilung" placeholder="Marketing" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="firma" className="form-label">Firma</label>
                        <input type="text" className="form-control" id="firma" name="firma" placeholder="Beispiel GmbH" />
                    </div>
                    <button type="submit" className="btn btn-primary">Absenden</button>
                </form>
            </div>
        </div>
    );
}

export default Formular;