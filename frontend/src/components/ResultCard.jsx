export default function ResultCard({ result }) {

  if (!result) return null;

  return (

    <div className="mt-10 bg-white rounded-3xl shadow-xl p-8">

      <h2 className="text-3xl font-bold text-green-800 mb-8 text-center">
        Detection Result
      </h2>

      <div className="grid lg:grid-cols-2 gap-10">

        {/* Uploaded Image */}

        <div>

          <h3 className="font-semibold text-lg mb-4">
            Uploaded Image
          </h3>

          <img
            src={`http://127.0.0.1:8000${result.uploaded_image}`}
            alt="Uploaded"
            className="rounded-2xl shadow-lg w-full"
          />

        </div>

        {/* Segmentation */}

        <div>

          <h3 className="font-semibold text-lg mb-4">
            Segmentation Result
          </h3>

          <img
            src={`http://127.0.0.1:8000${result.mask}`}
            alt="Mask"
            className="rounded-2xl shadow-lg w-full"
          />

        </div>

      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-green-50 rounded-2xl p-6">

          <h4 className="text-gray-500">
            Disease
          </h4>

          <p className="text-2xl font-bold text-green-700 mt-2">
            {result.disease}
          </p>

        </div>

        <div className="bg-green-50 rounded-2xl p-6">

          <h4 className="text-gray-500">
            Infection
          </h4>

          <p className="text-2xl font-bold text-green-700 mt-2">
            {result.disease_percentage}%
          </p>

        </div>

        <div className="bg-green-50 rounded-2xl p-6">

          <h4 className="text-gray-500">
            Severity
          </h4>

          <p className="text-2xl font-bold text-red-600 mt-2">
            {result.severity}
          </p>

        </div>

      </div>

      <div className="mt-10 bg-yellow-50 border-l-4 border-yellow-500 rounded-2xl p-6">

        <h3 className="font-bold text-xl mb-3">
          AI Recommendation
        </h3>

        <p className="text-gray-700 leading-7">
          {result.recommendation}
        </p>

      </div>

    </div>

  );

}