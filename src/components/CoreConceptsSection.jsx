import { CORE_CONCEPTS } from "/src/data.js";
import CoreConcepts from "./CoreConcepts.jsx";
import { Section } from "./Section.jsx";

export default function CoreConceptsSelection() {
  return (
    
    <Section id="core-concepts"  title="Core Concepts" className="mb-4">
      <ul>
        {CORE_CONCEPTS.map((val) => (
          <CoreConcepts key={val.title} {...val} />
        ))}
      </ul>
    </Section>
  );
}
