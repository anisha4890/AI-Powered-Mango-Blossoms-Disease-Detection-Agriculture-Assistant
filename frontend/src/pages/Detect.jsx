import UploadCard from "../components/UploadCard";

export default function Detect() {
  return (
    <div className="py-10">

      <div className="text-center mb-10">

        <p className="text-green-700 font-semibold uppercase tracking-widest">
          Disease Detection
        </p>

        <h1 className="text-4xl font-bold text-gray-800 mt-3">
          Mango Blossoms Disease Detection
        </h1>

        <p className="text-gray-500 mt-4 max-w-3xl mx-auto">
          Upload a mango blossom image to detect diseases using
          YOLOv8 segmentation, estimate infection severity,
          and receive AI-powered treatment recommendations.
        </p>

      </div>

      <UploadCard />

    </div>
  );
}