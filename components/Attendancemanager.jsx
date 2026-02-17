import React, { useState, useEffect, useRef } from 'react';

const AttendanceManager = () => {
  const [isWorking, setIsWorking] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [logs, setLogs] = useState([]);
  const [currentDateTime, setCurrentDateTime] = useState(new Date()); // State for live clock
  const timerRef = useRef(null);
  const clockRef = useRef(null);

  // Effect to update the live clock every second
  useEffect(() => {
    clockRef.current = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(clockRef.current);
  }, []);

  // Handle the Toggle
  const handleToggle = () => {
    const now = new Date();
    const timestamp = now.toLocaleTimeString();
    const date = now.toLocaleDateString();

    if (!isWorking) {
      // Logic for Checking In
      setIsWorking(true);
      setLogs([...logs, { date, start: timestamp, end: null }]);
      
      // Start the attendance session clock
      timerRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      // Logic for Checking Out
      setIsWorking(false);
      clearInterval(timerRef.current);
      
      // Update the last log entry with end time
      const updatedLogs = [...logs];
      updatedLogs[updatedLogs.length - 1].end = timestamp;
      setLogs(updatedLogs);
      setElapsedTime(0); // Reset timer for next shift
    }
  };

  // Format seconds to HH:MM:SS for session time
  const formatElapsedTime = (seconds) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Office Attendance</h2>
      
      {/* Real-time Date and Time Display */}
      <div style={{ 
        marginBottom: '20px', 
        padding: '10px', 
        backgroundColor: '#f4f4f4', 
        borderRadius: '5px',
        textAlign: 'center' 
      }}>
        <p style={{ margin: 0, fontSize: '1.2rem' }}>
          <strong>Current Date:</strong> {currentDateTime.toLocaleDateString()}
        </p>
        <p style={{ margin: '5px 0 0 0', fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }}>
          {currentDateTime.toLocaleTimeString()}
        </p>
      </div>

      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc' }}>
        <p>Status: <strong>{isWorking ? 'WORKING' : 'NOT WORKING'}</strong></p>
        <h3>Current Session: {formatElapsedTime(elapsedTime)}</h3>
        
        <button 
          onClick={handleToggle}
          style={{
            padding: '10px 20px',
            backgroundColor: isWorking ? '#ff4d4d' : '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {isWorking ? 'Check Out' : 'Check In'}
        </button>
      </div>

      <h3>Attendance Logs</h3>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Check In</th>
            <th>Check Out</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, index) => (
            <tr key={index}>
              <td>{log.date}</td>
              <td>{log.start}</td>
              <td>{log.end || '---'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceManager;