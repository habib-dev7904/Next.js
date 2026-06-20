import { supabase } from "@/lib/supabase";

export default async function PlansPage(){

  const { data: plans } = await supabase
    .from("plans")
    .select("*")
    .order("created_at", {
      ascending:false
    });


  return (
    <main className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Saved Study Plans 📚
      </h1>


      <div className="space-y-5">

        {plans?.map((item)=>(
          <div
            key={item.id}
            className="bg-white p-6 rounded-xl shadow"
          >

            <h2 className="text-2xl font-bold">
              {item.subject}
            </h2>

            <p>
              Topics: {item.topics}
            </p>

            <p>
              Exam Date: {item.exam_date}
            </p>


            <hr className="my-4"/>


            <p className="whitespace-pre-line">
              {item.plan}
            </p>


          </div>
        ))}

      </div>

    </main>
  );
}