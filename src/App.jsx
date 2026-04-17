import Calendar from './components/Calendar';
import './App.css';

function App() {
  const now = new Date(2017, 2, 8);
  
  return (
    <div>
      <Calendar date={now} />
    </div>
  );
}

export default App;