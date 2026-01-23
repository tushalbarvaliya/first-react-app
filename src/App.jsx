// Important:
// For this project to work on CodeSandbox, image assets ("assets") folder
// must be stored in the public folder (as it's the case by default in this project)

import Header from "/src/components/Header";
import { Tabcontent } from "./components/Tabcontent.jsx";
import CoreConceptsSelection from "./components/CoreConceptsSection.jsx";

function App() {
  

  return (
    <div>
      <Header />
      <CoreConceptsSelection/>
      <Tabcontent/>    
      <main>
        <h2>Time to get started!</h2>
      </main>
    </div>
  );
}

export default App;
