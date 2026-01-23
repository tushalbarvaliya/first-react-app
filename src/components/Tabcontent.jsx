import { EXAMPLES } from "/src/data.js";
import TabButton from "./TabButton.jsx";
import { useState } from "react";
import { Section } from "./Section.jsx";
import { Tabs } from "./Tabs.jsx";
export const Tabcontent = () => {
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
    <>
      <Section id="examples" title="Exmples">
        <Tabs
        
          button={
            <>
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
            </>
          }
        >
          {tebcontant}
        </Tabs>
      </Section>
    </>
  );
};
