const BACKEND = "http://127.0.0.1:8000";

export default function ResultDashboard({ result }) {

  if (!result) return null;

  return (

    <div className="max-w-6xl mx-auto mt-12">

      <div className="bg-white rounded-3xl shadow-xl p-8">

        <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
          Detection Result
        </h2>

        {/* Images */}

        <div className="grid md:grid-cols-2 gap-8">

          <div>

            <h3 className="font-semibold text-lg mb-3 text-center">
              Uploaded Image
            </h3>

            <img
              src={BACKEND + result.uploaded_image}
              alt="Uploaded"
              className="rounded-xl shadow-lg w-full"
            />

          </div>

          <div>

            <h3 className="font-semibold text-lg mb-3 text-center">
              Segmentation Result
            </h3>

            <img
              src={BACKEND + result.mask_image}
              alt="Mask"
              className="rounded-xl shadow-lg w-full"
            />

          </div>

        </div>

        {/* Disease Information */}

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-green-50 rounded-xl p-6 shadow">

            <h3 className="text-gray-500">Disease</h3>

            <p className="text-2xl font-bold text-green-700">
              {result.disease}
            </p>

          </div>

          <div className="bg-blue-50 rounded-xl p-6 shadow">

            <h3 className="text-gray-500">Disease Percentage</h3>

            <p className="text-2xl font-bold text-blue-700">
              {result.disease_percentage} %
            </p>

          </div>

          <div className="bg-yellow-50 rounded-xl p-6 shadow">

            <h3 className="text-gray-500">Severity</h3>

            <p className="text-2xl font-bold text-yellow-700">
              {result.severity}
            </p>

          </div>

        </div>

        {/* Recommendation */}

        <div className="mt-10 bg-gray-50 rounded-xl p-6 shadow">

          <h3 className="text-xl font-bold text-green-700 mb-4">
            Recommendation
          </h3>

          <p className="whitespace-pre-wrap">
            {result.recommendation}
          </p>

        </div>

      </div>

    </div>

  );

}