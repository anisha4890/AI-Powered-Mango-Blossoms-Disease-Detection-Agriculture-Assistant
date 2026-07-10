import React, { useState } from "react";
import { askChatbot } from "../api/api";


function Chatbot({disease, severity}) {


    const [question, setQuestion] = useState("");
    const [language, setLanguage] = useState("en");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);



    const handleAsk = async()=>{


        if(!question){
            alert("Please enter your question");
            return;
        }


        try{


            setLoading(true);


            const response = await askChatbot(

                question,

                disease,

                severity,

                language

            );


            setAnswer(response.answer);


        }

        catch(error){

            console.log(error);

            setAnswer(
                "Unable to connect with chatbot"
            );

        }

        finally{

            setLoading(false);

        }


    };



    return (

        <div className="chatbot">


            <h2>
                🌱 AgriMitra AI Assistant
            </h2>



            <select

                value={language}

                onChange={(e)=>
                    setLanguage(e.target.value)
                }

            >

                <option value="en">
                    English
                </option>


                <option value="hi">
                    Hindi
                </option>


                <option value="pa">
                    Punjabi
                </option>


            </select>



            <textarea

                placeholder="Ask your farming question..."

                value={question}

                onChange={(e)=>
                    setQuestion(e.target.value)
                }

            />



            <button onClick={handleAsk}>

                {
                    loading
                    ?
                    "Thinking..."
                    :
                    "Ask"
                }

            </button>




            {
                answer &&

                <div className="chat-answer">

                    <h3>
                        Assistant:
                    </h3>


                    <p>
                        {answer}
                    </p>


                </div>

            }


        </div>

    );

}


export default Chatbot;