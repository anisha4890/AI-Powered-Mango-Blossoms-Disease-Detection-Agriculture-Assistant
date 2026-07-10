import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000"
});


export const predictDisease = async (image, language="en") => {

    const formData = new FormData();

    formData.append("image", image);
    formData.append("language", language);


    const response = await API.post(
        "/predict",
        formData,
        {
            headers:{
                "Content-Type":"multipart/form-data"
            }
        }
    );


    return response.data;
};



export const askChatbot = async(
    question,
    disease,
    severity,
    language="en"
)=>{

    const formData = new FormData();

    formData.append("question",question);
    formData.append("disease",disease);
    formData.append("severity",severity);
    formData.append("language",language);


    const response = await API.post(
        "/chat",
        formData
    );


    return response.data;
};