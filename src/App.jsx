// Important:
// For this project to work on CodeSandbox, image assets ("assets") folder
// must be stored in the public folder (as it's the case by default in this project)

import { CORE_CONCEPTS, EXAMPLES } from "/src/data.js";
import Header from "/src/components/Header";
import CoreConcepts from "/src/components/CoreConcepts.jsx";
import TabButton from "/src/components/TabButton.jsx";
import { useState } from "react";

function App() {
  const [topic, setTopic] = useState();
  function onClick(values) {
    setTopic(values);
  }

  let tebcontant = <p>Please Select the Topic.</p>;

  if (topic) {
    tebcontant = (
      <div id="tab-content" className="text-left">
        <h3 className="font-bold mb-2">{EXAMPLES[topic].title}</h3>
        <p>{EXAMPLES[topic].description}</p>
        <pre className="">
          <code>{EXAMPLES[topic].code}</code>
        </pre>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <section id="core-concepts" className="mb-4">
        <h1 className="text-center font-bold mb-8 text-4xl">Core Concepts</h1>
        <ul className="">
          {CORE_CONCEPTS.map((val) => (
            <CoreConcepts key={val.title}{...val} />
          ))}
        </ul>
      </section>
      <section id="examples">
        <h2>Exmples</h2>
        <menu>
          <TabButton
            isSelected={topic === "components"}
            onClick={() => onClick("components")}
          >
            Component
          </TabButton>
          <TabButton
            isSelected={topic === "jsx"}
            onClick={() => onClick("jsx")}
          >
            JSX
          </TabButton>
          <TabButton
            isSelected={topic === "props"}
            onClick={() => onClick("props")}
          >
            Props
          </TabButton>
          <TabButton
            isSelected={topic === "state"}
            onClick={() => onClick("state")}
          >
            States
          </TabButton>
        </menu>
      </section>
      {tebcontant}
      <main>
        <h2>Time to get started!</h2>
      </main>
    </div>
  );
}

export default App;
