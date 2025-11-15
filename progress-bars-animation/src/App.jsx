import "./App.css";
import ProgressBar from "./components/ProgressBar";
import Progressbar100 from "./components/Progressbar100";

function App() {
  const progress = [0, 10, 20, 40, 60, 80, 100];
  const progrescount = 100;
  return (
    <>
      <div className="main-container">
        <h1>Progress Bar</h1>
      </div>
      {progress.map((item) => {
        return (
          <>
            <ProgressBar progress={item} />
          </>
        );
      })}
      <Progressbar100 progress={progrescount} />
    </>
  );
}

export default App;
