// "use client";

// import { useState } from "react";

// export default function StudyForm() {

//   const [subject,setSubject] = useState("");
//   const [topics,setTopics] = useState("");
//   const [date,setDate] = useState("");

//   return (

//     <div className="bg-white p-6 rounded-xl shadow">

//       <label>Subject</label>
//       <input
//         className="w-full border p-2 mb-4"
//         placeholder="JavaScript"
//         onChange={(e)=>setSubject(e.target.value)}
//       />


//       <label>Topics</label>
//       <textarea
//         className="w-full border p-2 mb-4"
//         placeholder="DOM, React, API"
//         onChange={(e)=>setTopics(e.target.value)}
//       />


//       <label>Exam Date</label>
//       <input
//         type="date"
//         className="w-full border p-2 mb-4"
//         onChange={(e)=>setDate(e.target.value)}
//       />


//       <button
//         className="bg-black text-white px-5 py-2 rounded"
//       >
//         Generate Plan
//       </button>


//     </div>

//   )
// }
"use client";

import { useState } from "react";

export default function StudyForm() {

  const [subject, setSubject] = useState("");
  const [topics, setTopics] = useState("");
  const [date, setDate] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);


  async function generatePlan() {

  setLoading(true);
  setPlan("");

  try {

    const response = await fetch("/api/generate", {
      method: "POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        subject,
        topics,
        date
      })
    });


    const data = await response.json();

    console.log(data);


    if(data.plan){
      setPlan(data.plan);
    } else {
      setPlan("No response from AI");
    }


  } catch(error){

    console.log(error);
    setPlan("Something went wrong");

  }


  setLoading(false);

}


  return (

    <div className="bg-white p-6 rounded-xl shadow">


      <label>Subject</label>

      <input
        className="w-full border p-2 mb-4"
        placeholder="JavaScript"
        onChange={(e)=>setSubject(e.target.value)}
      />


      <label>Topics</label>

      <textarea
        className="w-full border p-2 mb-4"
        placeholder="DOM, React, API"
        onChange={(e)=>setTopics(e.target.value)}
      />


      <label>Exam Date</label>

      <input
        type="date"
        className="w-full border p-2 mb-4"
        onChange={(e)=>setDate(e.target.value)}
      />


      <button
        onClick={generatePlan}
        className="bg-black text-white px-5 py-2 rounded"
      >

        {loading ? "Generating..." : "Generate Plan"}

      </button>


      {plan && (

        <div className="mt-6 p-4 border rounded">

          <h2 className="font-bold">
            Your AI Study Plan
          </h2>

          <p className="whitespace-pre-line mt-2">
            {plan}
          </p>

        </div>

      )}


    </div>

  )
}
