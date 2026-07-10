import ResultCard from "./ResultCard";
import { useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";
import { predictDisease } from "../api/api";

export default function UploadCard() {

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  const handleImage = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(URL.createObjectURL(file));

  };

  const handlePredict = async () => {

    if (!image) return alert("Please upload an image.");

    try {

      setLoading(true);

      const res = await predictDisease(image);

      setResult(res);

    } catch (err) {

      alert("Prediction Failed");

      console.log(err);

    }

    setLoading(false);

  };

  return (

    <div className="max-w-5xl mx-auto">

      <div className="bg-white rounded-3xl shadow-xl p-10">

        <h2 className="text-3xl font-bold text-green-800 text-center">

          Upload Mango Blossom Image

        </h2>

        <p className="text-center text-gray-500 mt-3">

          Supported formats: JPG • JPEG • PNG • HEIC

        </p>

        <label className="mt-8 flex flex-col items-center justify-center border-2 border-dashed border-green-300 rounded-2xl h-80 cursor-pointer hover:bg-green-50 transition">

          {

            preview ?

            <img

              src={preview}

              alt="Preview"

              className="h-72 object-contain rounded-xl"

            />

            :

            <>

              <FaCloudUploadAlt className="text-7xl text-green-600" />

              <h3 className="mt-5 text-xl font-semibold">

                Drag & Drop Image Here

              </h3>

              <p className="text-gray-500 mt-2">

                or Click to Browse

              </p>

            </>

          }

          <input

            type="file"

            accept=".jpg,.jpeg,.png,.heic"

            hidden

            onChange={handleImage}

          />

        </label>

        <div className="flex justify-center mt-8">

          <button

            onClick={handlePredict}

            className="bg-green-700 hover:bg-green-800 text-white px-10 py-4 rounded-xl text-lg font-semibold transition"

          >

            {

              loading ?

              "Detecting..."

              :

              "Detect Disease"

            }

          </button>

        </div>

      </div>

      {

        result &&

        <div className="mt-10 bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-2xl font-bold text-green-700 mb-6">

            Detection Result

          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div>

              <h3 className="font-semibold mb-3">

                Uploaded Image

              </h3>

              <img

                src={`http://127.0.0.1:8000${result.uploaded_image}`}

                alt="Uploaded"

                className="rounded-xl"

              />

            </div>

            <div>

              <h3 className="font-semibold mb-3">

                Segmentation Result

              </h3>

              <img

                src={`http://127.0.0.1:8000${result.mask}`}

                alt="Mask"

                className="rounded-xl"

              />

            </div>

          </div>

          <div className="grid md:grid-cols-3 gap-5 mt-8">

            <div className="bg-green-50 rounded-xl p-5">

              <h4 className="text-gray-500">

                Disease

              </h4>

              <p className="font-bold text-xl">

                {result.disease}

              </p>

            </div>

            <div className="bg-green-50 rounded-xl p-5">

              <h4 className="text-gray-500">

                Infection %

              </h4>

              <p className="font-bold text-xl">

                {result.disease_percentage}%

              </p>

            </div>

            <div className="bg-green-50 rounded-xl p-5">

              <h4 className="text-gray-500">

                Severity

              </h4>

              <p className="font-bold text-xl">

                {result.severity}

              </p>

            </div>

          </div>

          <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-500 p-5 rounded-xl">

            <h4 className="font-bold mb-2">

              Recommendation

            </h4>

            <p>

              {result.recommendation}

            </p>

          </div>

        </div>

      }

    </div>

  );

}