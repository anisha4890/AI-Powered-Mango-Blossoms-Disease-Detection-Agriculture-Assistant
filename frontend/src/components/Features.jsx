import { FaLeaf, FaRobot, FaChartBar, FaLanguage, FaShieldAlt, FaMicroscope } from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf size={35} color="#2e7d32" />,
    title: "Disease Detection",
    text: "Upload a mango leaf image and detect diseases using YOLOv8 segmentation."
  },
  {
    icon: <FaChartBar size={35} color="#1565c0" />,
    title: "Severity Analysis",
    text: "Measure the infected leaf percentage and classify disease severity."
  },
  {
    icon: <FaShieldAlt size={35} color="#ef6c00" />,
    title: "Treatment Recommendation",
    text: "Receive AI-generated prevention and treatment suggestions."
  },
  {
    icon: <FaLanguage size={35} color="#6a1b9a" />,
    title: "100+ Languages",
    text: "Recommendations can be translated into multiple languages."
  },
  {
    icon: <FaRobot size={35} color="#00897b" />,
    title: "AI Agricultural Assistant",
    text: "Ask follow-up questions about diseases, prevention and farming."
  },
  {
    icon: <FaMicroscope size={35} color="#c62828" />,
    title: "YOLOv8 + Mamba AI",
    text: "Computer Vision + Large Language Model working together."
  }
];

export default function Features() {
  return (
    <section
      style={{
        padding: "80px 10%",
        background: "#f8faf8"
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "40px",
          color: "#1b5e20",
          marginBottom: "50px"
        }}
      >
        Key Features
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "30px"
        }}
      >
        {features.map((item, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "18px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
              transition: ".3s"
            }}
          >
            {item.icon}

            <h3
              style={{
                marginTop: "20px",
                color: "#2e7d32"
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                marginTop: "12px",
                color: "#555",
                lineHeight: "28px"
              }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}