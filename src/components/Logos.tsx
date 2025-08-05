import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";
import tauriLogo from "../assets/tauri.svg";
import tsLogo from "../assets/typescript.svg";
import "../styles/Logos.css";
const Logos = () => {
  return (
    <>
      <div className="row">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo vite" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        <a href="https://www.typescriptlang.org/docs" target="_blank">
          <img src={tsLogo} className="logo typescript" alt="typescript logo" />
        </a>
        <a href="https://tauri.app" target="_blank">
          <img src={tauriLogo} className="logo tauri" alt="Tauri logo" />
        </a>
        </a>
      </div>
      <p className="read-the-docs">
        Click on the Logos to learn more about the framework
      </p>
    </>
  );
};

export default Logos;
