import logo from './logo.svg';
import './App.css';
import Info from './components/Info/Info';
import Achievements from './components/Achievements/Achievements';
import Members from './components/Members/Members';

function App() {
  return (
    <div className="App">
      <Info></Info>
      <Achievements></Achievements>
      <Members></Members>
    </div>
  );
}

export default App;
