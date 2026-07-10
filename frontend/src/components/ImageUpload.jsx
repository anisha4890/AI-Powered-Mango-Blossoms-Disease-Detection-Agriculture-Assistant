import { useState } from "react";
import { predictDisease } from "../api/api";

export default function ImageUpload() {

  const [image, setImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

const [language, setLanguage] = useState("en");

const [loading, setLoading] = useState(false);

const [result, setResult] = useState(null);

  const handleImage = (e) => {

  const file = e.target.files[0];

  if (!file) return;

  setSelectedFile(file);

  setImage(URL.createObjectURL(file));

};
const handlePredict = async () => {

  if (!selectedFile) {

    alert("Please select an image.");

    return;

  }

  try {

    setLoading(true);

    const response = await predictDisease(

      selectedFile,

      language

    );

    setResult(response);

  }

  catch (err) {

    console.log(err);

    alert("Prediction Failed");

  }

  finally {

    setLoading(false);

  }

};

  return (

    <div
      style={{
        maxWidth: "1100px",
        margin: "auto",
      }}
    >

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
        }}
      >

        {/* LEFT */}

        <div
          style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "35px",
            boxShadow: "0 10px 30px rgba(0,0,0,.08)",
          }}
        >

          <h2
            style={{
              color: "#1b5e20",
              marginBottom: "20px",
            }}
          >
            Upload Mango Leaf
          </h2>

          <div
            style={{
              border: "3px dashed #4caf50",
              borderRadius: "18px",
              height: "320px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
              cursor: "pointer",
              background: "#f7fff7",
            }}
          >

            {image ? (
              <img
                src={image}
                alt=""
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  borderRadius: "15px",
                }}
              />
            ) : (
              <>
                <h2>📷</h2>

                <h3>Drag & Drop Image</h3>

                <p>or</p>

                <label
                  style={{
                    background: "#2e7d32",
                    color: "#fff",
                    padding: "12px 25px",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  Choose Image

                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleImage}
                  />

                </label>
              </>
            )}

          </div>

          <br />

          <select
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
  style={{
    width: "100%",
    padding: "15px",
    borderRadius: "10px",
    fontSize: "16px",
  }}
>
  <option value="en">English</option>
  <option value="hi">Hindi</option>
  <option value="pa">Punjabi</option>
</select>

          <br />
          <br />

          <button
  onClick={handlePredict}
  style={{
    width: "100%",
    padding: "18px",
    background: "#2e7d32",
    color: "white",
    fontSize: "18px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  }}
>

  {loading ? "Detecting..." : "Detect Disease"}

</button>

        </div>

        {/* RIGHT */}

        <div
          style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "35px",
            boxShadow: "0 10px 30px rgba(0,0,0,.08)",
          }}
        >

          <h2
            style={{
              color: "#1b5e20",
            }}
          >
            Prediction Result
          </h2>

          <hr />

          <br />

          <h3>Disease</h3>

          <div
            style={{
              background: "#f4f4f4",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
           {result ? result.disease : "Waiting..."}
          </div>

          <br />

          <h3>Severity</h3>

          <div
            style={{
              background: "#f4f4f4",
              height: "18px",
              borderRadius: "20px",
            }}
          />

          <br />

          <h3>Disease Area</h3>

          <div
            style={{
              background: "#f4f4f4",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
           {result ? result.disease_percentage + " %" : "0 %"}
          </div>

          <br />

          <h3>Recommendation</h3>

          <div
            style={{
              background: "#f4f4f4",
              minHeight: "150px",
              padding: "20px",
              borderRadius: "12px",
            }}
          >
            {result ? result.recommendation : "AI recommendation will appear here..."}
          </div>

        </div>

      </div>

    </div>

  );

}