import StudyForm from "@/components/StudyForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-4">
          PrepWise AI 📚
        </h1>

        <p className="text-center text-gray-600 mb-8">
          AI Smart Study Planner
        </p>

        <StudyForm />

      </div>

    </main>
  );
}
