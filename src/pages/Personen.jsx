import React, { useState, useEffect } from 'react';

function Personen() {
  const [personen, setPersonen] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://wiwa.uni-trier.de/personenapi/personen')
      .then(response => {
        return response.json();
      })
      .then(data => {
        setPersonen(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  return (
      <div className="card shadow">
        <div className="card-header">
          <h2 className="mb-0">Personen</h2>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : error ? (
            <div className="alert alert-danger mb-0" role="alert">
              Fehler beim Laden der Daten: {error}
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Vorname</th>
                    <th>Firma</th>
                    <th>Abteilung</th>
                  </tr>
                </thead>
                <tbody>
                  {personen.map(person => (
                    <tr key={person.id}>
                      <td>{person.id}</td>
                      <td>{person.vorname}</td>
                      <td>{person.firma}</td>
                      <td>{person.abteilung}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
  );
}

export default Personen;