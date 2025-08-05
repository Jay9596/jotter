import "./styles/App.css";
import Logos from "./components/Logos";
import Counter from "./components/Counter";
import Greeter from "./components/Greeter";

function App() {
  return (
    <>
      <Logos />
      <h1>Welcome to Tauri</h1>
      <Counter />
      <div style={{padding: '20px'}}> 
        <Greeter />
      </div> 
    </>
  );
}

export default App;
