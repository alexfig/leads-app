import LeadForm from "@/app/components/LeadForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-lime-100 flex flex-col items-center justify-center py-10 md:py-20">
        <div className="mx-2">
          <h1 className="text-4xl md:text-6xl font-black text-center md:text-left">
            Get An Assessment
          </h1>
          <h1 className="text-4xl md:text-6xl font-black text-center md:text-left">
            Of Your Immigration Case
          </h1>
        </div>
      </header>
      <div className="text-center flex flex-col items-center justify-center py-10 mx-5">
        <h2 className="text-2xl font-bold">
          Want to understand your visa options?
        </h2>
        <p className="mt-3 text-xl font-bold max-w-2xl">
          Submit the form below and our team of experienced attorneys will
          review your information and send a preliminary assessment of our case
          based on your goals.
        </p>

        <div className="flex flex-col items-center justify-center  w-full max-w-md py-10">
          <LeadForm />
        </div>
      </div>
    </main>
  );
}
