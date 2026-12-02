import { useId, useState } from "react";

export default function FaqAccordion({ items }) {
  const baseId = useId();
  const [openId, setOpenId] = useState(null);

  return (
    <div className="accordion shadow-sm">
      {items.map((item) => {
        const isOpen = item.id === openId;
        const panelId = `${baseId}-${item.id}`;

        return (
          <div className="accordion-item" key={item.id}>
            <h3 className="accordion-header">
              <button
                type="button"
                className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                {item.question}
              </button>
            </h3>
            <div id={panelId} className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}>
              <div className="accordion-body">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}