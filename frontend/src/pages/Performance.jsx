import {
  FaBullseye,
  FaChartLine,
  FaCheckCircle,
  FaBrain,
} from "react-icons/fa";

export default function Performance() {
  return (
    <div className="space-y-10">

      {/* Heading */}

      <div className="text-center">

        <h1 className="text-4xl font-bold text-green-900">
          Model Performance Dashboard
        </h1>

        <p className="text-gray-600 mt-3">
          Performance evaluation of YOLOv8 Segmentation Model and
          AI Agricultural Assistant.
        </p>

      </div>

      {/* Metrics */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">

          <FaBullseye className="text-green-700 text-4xl mx-auto mb-4" />

          <h2 className="font-semibold">Precision</h2>

          <p className="text-3xl font-bold text-green-700 mt-3">
            58.9%
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">

          <FaChartLine className="text-green-700 text-4xl mx-auto mb-4" />

          <h2 className="font-semibold">Recall</h2>

          <p className="text-3xl font-bold text-green-700 mt-3">
            47.7%
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">

          <FaCheckCircle className="text-green-700 text-4xl mx-auto mb-4" />

          <h2 className="font-semibold">mAP@50</h2>

          <p className="text-3xl font-bold text-green-700 mt-3">
            46.5%
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">

          <FaBrain className="text-green-700 text-4xl mx-auto mb-4" />

          <h2 className="font-semibold">mAP@50-95</h2>

          <p className="text-3xl font-bold text-green-700 mt-3">
            28.3%
          </p>

        </div>

      </div>

      {/* Model Comparison */}

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-green-900 mb-6">
          Training Comparison
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full border">

            <thead>

              <tr className="bg-green-700 text-white">

                <th className="p-3">Model</th>

                <th className="p-3">Epochs</th>

                <th className="p-3">Precision</th>

                <th className="p-3">Recall</th>

                <th className="p-3">mAP@50</th>

                <th className="p-3">mAP@50-95</th>

                <th className="p-3">Status</th>

              </tr>

            </thead>

            <tbody>

              <tr className="text-center border-b">

                <td className="p-3">YOLOv8n-seg</td>

                <td>50</td>

                <td>57.9%</td>

                <td>46.3%</td>

                <td>45.2%</td>

                <td>28.1%</td>

                <td>Baseline</td>

              </tr>

              <tr className="text-center bg-green-50 border-b font-semibold">

                <td className="p-3">YOLOv8s-seg</td>

                <td>100</td>

                <td className="text-green-700">58.9%</td>

                <td className="text-green-700">47.7%</td>

                <td className="text-green-700">46.5%</td>

                <td className="text-green-700">28.3%</td>

                <td>

                  <span className="bg-green-700 text-white px-3 py-1 rounded-full">

                    ⭐ Selected

                  </span>

                </td>

              </tr>

              <tr className="text-center">

                <td className="p-3">

                  YOLOv8s-seg + RandAugment

                </td>

                <td>87</td>

                <td>46.4%</td>

                <td>48.3%</td>

                <td>44.7%</td>

                <td>27.9%</td>

                <td>Experimental</td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>
            {/* Training Graphs */}

      <div>

        <h2 className="text-2xl font-bold text-green-900 mb-6">
          Model Evaluation Results
        </h2>

        {/* Row 1 */}

        <div className="grid md:grid-cols-2 gap-6 mb-6">

          <div className="bg-white rounded-xl shadow-lg p-5">

            <h3 className="font-bold text-center mb-4">
              Results Curve
            </h3>

            <img
              src="/graphs/results.png"
              alt="Results"
              className="w-full h-56 object-contain rounded-lg"
            />

          </div>

          <div className="bg-white rounded-xl shadow-lg p-5">

            <h3 className="font-bold text-center mb-4">
              Confusion Matrix
            </h3>

            <img
              src="/graphs/confusion_matrix.png"
              alt="Confusion Matrix"
              className="w-full h-56 object-contain rounded-lg"
            />

          </div>

        </div>

        {/* Row 2 */}

        <div className="grid md:grid-cols-3 gap-6 mb-6">

          <div className="bg-white rounded-xl shadow-lg p-5">

            <h3 className="font-bold text-center mb-4">
              Normalized Matrix
            </h3>

            <img
              src="/graphs/confusion_matrix_normalized.png"
              alt="Normalized Matrix"
              className="w-full h-52 object-contain rounded-lg"
            />

          </div>

          <div className="bg-white rounded-xl shadow-lg p-5">

            <h3 className="font-bold text-center mb-4">
              Precision Recall Curve
            </h3>

            <img
              src="/graphs/MaskPR_curve.png"
              alt="PR Curve"
              className="w-full h-52 object-contain rounded-lg"
            />

          </div>

          <div className="bg-white rounded-xl shadow-lg p-5">

            <h3 className="font-bold text-center mb-4">
              Precision Curve
            </h3>

            <img
              src="/graphs/MaskP_curve.png"
              alt="Precision Curve"
              className="w-full h-52 object-contain rounded-lg"
            />

          </div>

        </div>

        {/* Row 3 */}

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white rounded-xl shadow-lg p-5">

            <h3 className="font-bold text-center mb-4">
              Recall Curve
            </h3>

            <img
              src="/graphs/MaskR_curve.png"
              alt="Recall Curve"
              className="w-full h-52 object-contain rounded-lg"
            />

          </div>

          <div className="bg-white rounded-xl shadow-lg p-5">

            <h3 className="font-bold text-center mb-4">
              F1 Score Curve
            </h3>

            <img
              src="/graphs/MaskF1_curve.png"
              alt="F1 Curve"
              className="w-full h-52 object-contain rounded-lg"
            />

          </div>

        </div>

      </div>

      {/* Model Information */}

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-green-900 mb-6">
          Model Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="space-y-3">

            <p><strong>Selected Model :</strong> YOLOv8s-seg</p>

            <p><strong>Dataset :</strong> Mango Blossom Dataset</p>

            <p><strong>Disease Classes :</strong> Healthy, Blossom Blight, Powdery Mildew</p>

            <p><strong>Training :</strong> 100 Epochs</p>

          </div>

          <div className="space-y-3">

            <p><strong>AI Assistant :</strong> Mamba-790M</p>

            <p><strong>Framework :</strong> FastAPI + React + Tailwind CSS</p>

            <p><strong>Deployment :</strong> YOLOv8s-seg + Mamba Chatbot</p>

            <p>
              <strong>Evaluation :</strong><br />
              Precision • Recall • mAP@50 • mAP@50-95<br />
              Confusion Matrix • PR Curve • F1 Curve
            </p>

          </div>

        </div>

      </div>

      {/* Conclusion */}

      <div className="bg-green-50 border-l-8 border-green-700 rounded-2xl p-8">

        <h2 className="text-2xl font-bold text-green-900 mb-3">
          Conclusion
        </h2>

        <p className="text-gray-700 leading-8">

          Three YOLOv8 segmentation models were trained and evaluated
          using different configurations. The YOLOv8s-seg model trained
          for 100 epochs achieved the best balance of Precision,
          Recall, mAP@50 and mAP@50-95. Therefore, this model was
          selected for deployment in the AgriMitra AI system for
          mango blossom disease detection and severity estimation.

        </p>

      </div>

    </div>
  );
}