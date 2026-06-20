
import Groq from "groq-sdk";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";


const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


export async function POST(req: Request) {

  try {

    const body = await req.json();

    console.log("Received:", body);


    const completion = await groq.chat.completions.create({

      model: "llama-3.3-70b-versatile",

      messages:[
        {
          role:"user",
          content:
          `Create a study plan.

          Subject: ${body.subject}

          Topics: ${body.topics}

          Exam Date: ${body.date}`
        }
      ]

    });


 const plan = completion.choices[0].message.content;
try {

  const { data, error } = await supabase
    .from("plans")
    .insert({
      subject: body.subject,
      topics: body.topics,
      exam_date: body.date,
      plan: plan,
    })
    .select();


  if (error) {
    console.log("SUPABASE INSERT ERROR:", error);
    throw error;
  }


  console.log("SUPABASE SAVED:", data);


} catch (err) {

  console.log("DATABASE FAILED:", err);

}

    return NextResponse.json({
      plan
    });


  } catch(error:any){

    console.log("ERROR:", error.message);


    return NextResponse.json(
      {
        error:error.message
      },
      {
        status:500
      }
    );

  }

}