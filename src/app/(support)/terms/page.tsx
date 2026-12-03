
export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#faf9f6] px-8 py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold">
          Terms and Conditions
        </h1>

        <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold">
            General Terms
          </h2>

          <p className="mt-3 text-gray-600">
            By using the NOVA website, you agree to follow
            the terms and conditions of our store.
          </p>

          <h2 className="mt-8 text-xl font-semibold">
            Privacy
          </h2>

          <p className="mt-3 text-gray-600">
            We respect your privacy and are committed to
            protecting your information.
          </p>
        </div>
      </div>
    </main>
  );
}
