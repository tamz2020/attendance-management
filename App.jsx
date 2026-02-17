import AttendanceManager from './components/Attendancemanager';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Workforce Tracker</h1>
      </header>
      <main>
        {/* This component handles the toggle logic, clock, and logs */}
        <AttendanceManager />
      </main>
    </div>
  );
}

export default App;