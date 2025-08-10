//import logo from './logo.svg';
import './App.css';

import Headers from './components/Header';
import GridMenu from './components/GridMenu';
import QuickActionCard from './components/QuickActionCard';

function App() {
  return (
    <div>
      
      <Headers/>
      <GridMenu/>
      <QuickActionCard
        title="Quick Transfer"
        description="Create your templates here to make transfer quicker"
        color="#00bcd4"
      />
      <QuickActionCard
        title="Quick Payment"
        description="Paying your bills with templates is faster"
        color="#f44336"
      />
    </div>
  );
}

export default App;
