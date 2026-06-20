import { useState, useEffect } from 'react';

export const usePatientData = (targetPatientName = 'Jessica Taylor') => {
  const [data, setData] = useState(null);
  const [allPatients, setAllPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Encode the credentials as instructed: "we expect that you encrypt the key yourself using the proper methods."
        const username = 'coalition';
        const password = 'skills-test';
        const encodedCredentials = btoa(`${username}:${password}`);
        
        const response = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
          method: 'GET',
          headers: {
            'Authorization': `Basic ${encodedCredentials}`
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        
        // Find Jessica Taylor
        const targetPatient = result.find(p => p.name === targetPatientName);
        
        if (targetPatient) {
          setData(targetPatient);
          setAllPatients(result);
        } else {
          setError('Target patient not found.');
        }
      } catch (e) {
        setError(e.message || 'An error occurred while fetching data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [targetPatientName]);

  return { data, allPatients, loading, error };
};
