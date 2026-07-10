import {
  FaLeaf,
  FaRobot,
  FaLanguage,
  FaBrain,
  FaCode,
  FaServer,
} from "react-icons/fa";

export default function About() {

  const tech = [
    {
      icon: <FaLeaf />,
      title: "YOLOv8 Segmentation",
      desc: "Detects mango blossom diseases and estimates infected area."
    },
    {
      icon: <FaBrain />,
      title: "Mamba AI",
      desc: "Provides intelligent agricultural recommendations and answers."
    },
    {
      icon: <FaLanguage />,
      title: "Multilingual Translation",
      desc: "Supports recommendations in 100+ languages."
    },
    {
      icon: <FaServer />,
      title: "FastAPI Backend",
      desc: "Handles prediction, chatbot and translation APIs."
    },
    {
      icon: <FaCode />,
      title: "React Frontend",
      desc: "Modern responsive dashboard using React + Tailwind CSS."
    },
    {
      icon: <FaRobot />,
      title: "Agricultural Assistant",
      desc: "Interactive chatbot for farming guidance."
    }
  ];

  return (

    <div className="space-y-12">

      {/* Heading */}

      <div>

        <h1 className="text-5xl font-bold text-green-900">

          About AgriMitra AI

        </h1>

        <p className="mt-4 text-gray-600 text-lg leading-8">

          AgriMitra AI is an Artificial Intelligence powered
          agricultural assistant developed for automatic mango
          blossom disease detection using computer vision,
          disease severity estimation, multilingual treatment
          recommendation and intelligent farmer assistance.

        </p>

      </div>

      {/* Project Overview */}

      <div className="bg-white rounded-3xl shadow-lg p-10">

        <h2 className="text-3xl font-bold mb-6">

          Project Overview

        </h2>

        <p className="text-gray-600 leading-8">

          The system combines Computer Vision and Artificial
          Intelligence to help farmers identify diseases at an
          early stage.

          After uploading a mango blossom image, the model
          detects disease, estimates infection percentage,
          predicts severity and generates treatment
          recommendations.

          Farmers can further interact with the AI Agricultural
          Assistant to ask questions regarding disease,
          prevention, pesticides and farming practices.

        </p>

      </div>

      {/* Technologies */}

      <div>

        <h2 className="text-3xl font-bold mb-8">

          Technologies Used

        </h2>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {tech.map((item, index)=>(

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition"
            >

              <div className="text-4xl text-green-700">

                {item.icon}

              </div>

              <h3 className="text-xl font-bold mt-6">

                {item.title}

              </h3>

              <p className="text-gray-600 mt-4">

                {item.desc}

              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Workflow */}

      <div className="bg-white rounded-3xl shadow-lg p-10">

        <h2 className="text-3xl font-bold mb-8">

          System Workflow

        </h2>

        <div className="grid md:grid-cols-5 gap-6 text-center">

          <div>

            <div className="w-16 h-16 rounded-full bg-green-700 text-white flex items-center justify-center mx-auto text-2xl">

              1

            </div>

            <p className="mt-4 font-semibold">

              Upload Image

            </p>

          </div>

          <div>

            <div className="w-16 h-16 rounded-full bg-green-700 text-white flex items-center justify-center mx-auto text-2xl">

              2

            </div>

            <p className="mt-4 font-semibold">

              YOLO Detection

            </p>

          </div>

          <div>

            <div className="w-16 h-16 rounded-full bg-green-700 text-white flex items-center justify-center mx-auto text-2xl">

              3

            </div>

            <p className="mt-4 font-semibold">

              Severity Analysis

            </p>

          </div>

          <div>

            <div className="w-16 h-16 rounded-full bg-green-700 text-white flex items-center justify-center mx-auto text-2xl">

              4

            </div>

            <p className="mt-4 font-semibold">

              Recommendation

            </p>

          </div>

          <div>

            <div className="w-16 h-16 rounded-full bg-green-700 text-white flex items-center justify-center mx-auto text-2xl">

              5

            </div>

            <p className="mt-4 font-semibold">

              AI Assistant

            </p>

          </div>

        </div>

      </div>


    </div>

  );

}