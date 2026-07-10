import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(to right,#f6fff7,#eefcf2)"
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          textAlign: "center",
          padding: "20px"
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            fontSize: "58px",
            color: "#1b5e20",
            fontWeight: "bold"
          }}
        >
          AI Powered Mango Disease Detection
          <br />
          & Agricultural Assistant
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            marginTop: "20px",
            fontSize: "22px",
            color: "#555"
          }}
        >
          Detect Mango Diseases using AI,
          View Disease Severity,
          Get Treatment Recommendation,
          and Chat with an Agricultural Assistant.
        </motion.p>

        <motion.div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            gap: "20px"
          }}
        >
          <Link to="/detect">
            <button
              style={{
                background: "#2e7d32",
                color: "white",
                border: "none",
                padding: "15px 35px",
                borderRadius: "12px",
                fontSize: "18px",
                cursor: "pointer"
              }}
            >
              Detect Disease
            </button>
          </Link>

          <Link to="/chat">
            <button
              style={{
                background: "#1565c0",
                color: "white",
                border: "none",
                padding: "15px 35px",
                borderRadius: "12px",
                fontSize: "18px",
                cursor: "pointer"
              }}
            >
              AI Chatbot
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}