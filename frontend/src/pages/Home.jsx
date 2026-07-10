import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaRobot,
  FaChartLine,
  FaLanguage,
  FaHeartbeat,
  FaFlask,
} from "react-icons/fa";

export default function Home() {
  const features = [
    {
      icon: <FaLeaf />,
      title: "Disease Detection",
      desc: "Detect mango blossom diseases using YOLOv8 segmentation.",
      link: "/detect",
    },
    {
      icon: <FaHeartbeat />,
      title: "Severity Analysis",
      desc: "Estimate disease severity using infected area percentage.",
      link: "/detect",
    },
    {
      icon: <FaFlask />,
      title: "Treatment Recommendation",
      desc: "Receive disease-specific prevention and treatment advice.",
      link: "/detect",
    },
    {
      icon: <FaRobot />,
      title: "AI Agricultural Assistant",
      desc: "Ask questions related to disease, farming and treatment.",
      link: "/chat",
    },
    {
      icon: <FaLanguage />,
      title: "Multilingual Support",
      desc: "Translate recommendations into 100+ languages.",
      link: "/chat",
    },
    {
      icon: <FaChartLine />,
      title: "Performance Dashboard",
      desc: "View model accuracy, mAP, precision and recall.",
      link: "/performance",
    },
  ];

  return (
    <div>

      {/* HERO */}
<section className="flex flex-col lg:flex-row items-center justify-center gap-16 py-16">

       <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="text-center max-w-4xl"
>

         <p className="text-gray-600 mt-8 text-lg leading-8 max-w-3xl mx-auto">
            Artificial Intelligence For Agriculture
          </p>

          <h1 className="text-6xl font-bold mt-6 leading-tight">

            AI Powered

            <span className="text-green-700">

              {" "}Mango Blossoms

            </span>

            <br />

            Disease Detection

            <br />

            & Agricultural Assistant

          </h1>

          <p className="text-gray-600 mt-8 text-lg leading-8">

            Detect mango blossom diseases using Artificial Intelligence,
            estimate severity, receive multilingual recommendations,
            and interact with an AI-powered agricultural assistant.

          </p>

         <div className="flex justify-center gap-5 mt-10">

            <Link
              to="/detect"
              className="bg-green-700 hover:bg-green-800 transition text-white px-8 py-4 rounded-xl"
            >
              Detect Disease
            </Link>

            <Link
              to="/chat"
              className="border border-green-700 text-green-700 hover:bg-green-700 hover:text-white transition px-8 py-4 rounded-xl"
            >
              AI Assistant
            </Link>

          </div>

        </motion.div>


      </section>

      {/* FEATURES */}

      <section className="py-12">

        <h2 className="text-4xl font-bold text-center">

          Platform Features

        </h2>

        <p className="text-center text-gray-500 mt-4">

          Everything required for intelligent mango blossom disease diagnosis.

        </p>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-14">

          {features.map((item, index) => (

            <motion.div
              whileHover={{ y: -8 }}
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8"
            >

              <div className="text-4xl text-green-700">

                {item.icon}

              </div>

              <h3 className="text-2xl font-bold mt-6">

                {item.title}

              </h3>

              <p className="text-gray-600 mt-4 leading-7">

                {item.desc}

              </p>

              <Link
                to={item.link}
                className="inline-block mt-6 text-green-700 font-semibold"
              >
                Explore →
              </Link>

            </motion.div>

          ))}

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="py-20">

        <h2 className="text-4xl font-bold text-center">

          How It Works

        </h2>

        <div className="grid md:grid-cols-4 gap-8 mt-16">

          <div className="text-center">

            <div className="bg-green-700 w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white text-2xl">
              1
            </div>

            <h3 className="font-bold mt-5">
              Upload Image
            </h3>

          </div>

          <div className="text-center">

            <div className="bg-green-700 w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white text-2xl">
              2
            </div>

            <h3 className="font-bold mt-5">
              AI Prediction
            </h3>

          </div>

          <div className="text-center">

            <div className="bg-green-700 w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white text-2xl">
              3
            </div>

            <h3 className="font-bold mt-5">
              Severity Analysis
            </h3>

          </div>

          <div className="text-center">

            <div className="bg-green-700 w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white text-2xl">
              4
            </div>

            <h3 className="font-bold mt-5">
              Recommendation
            </h3>

          </div>

        </div>

      </section>

    </div>
  );
}