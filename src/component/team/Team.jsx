import React from "react";
import "./Team.css";

const processSteps = [
  {
    step: "01",
    title: "Consultation & Requirement Analysis",
    description: "We begin by understanding your needs, design preferences, functional requirements, and budget. Whether you're an architect sharing blueprints or a homeowner with ideas, we listen carefully."
  },
  {
    step: "02",
    title: "Design Coordination & Planning",
    description: "Our team collaborates with you or your designer to finalize designs, select materials, and plan the execution. We provide technical inputs and suggestions to optimize functionality and aesthetics."
  },
  {
    step: "03",
    title: "Quotation & Approval",
    description: "Based on the finalized design and material selections, we provide a detailed, transparent quotation. Once approved, we prepare a comprehensive project timeline."
  },
  {
    step: "04",
    title: "Material Procurement",
    description: "We source premium quality materials as per specifications. Our quality checks ensure only the best materials enter our workshop."
  },
  {
    step: "05",
    title: "Manufacturing & Craftsmanship",
    description: "Our skilled craftsmen and modern machinery work in harmony to create your furniture and interior elements with precision and care. Every piece undergoes quality inspection."
  },
  {
    step: "06",
    title: "On-Site Installation",
    description: "Our experienced installation team ensures perfect fitting, alignment, and finishing. We handle all on-site carpentry work professionally and efficiently."
  },
  {
    step: "07",
    title: "Final Inspection & Handover",
    description: "We conduct a thorough inspection with you, address any final touches, and hand over the completed project. Your satisfaction is our success."
  },
  {
    step: "08",
    title: "After-Sales Support",
    description: "Our relationship doesn't end at handover. We provide warranty support and are always available for any assistance you may need."
  }
];

const ProcessPage = () => {
  return (
    <section className="process-page">
      <div className="process-header">
        <h3 className="process-subtitle">OUR WORK PROCESS</h3>
        <h1 className="process-title">From Concept to Completion</h1>
        <p className="process-tagline">
          A systematic approach to delivering exceptional furniture solutions
        </p>
      </div>

      <div className="process-container">
        <div className="process-steps">
          {processSteps.map((step, index) => (
            <div className="process-step" key={index}>
              <div className="step-left">
                <div className="step-number">{step.step}</div>
                <div className="step-connector"></div>
              </div>
              <div className="step-right">
                <div className="step-card">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessPage;