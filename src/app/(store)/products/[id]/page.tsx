import BackButton from "@/components/BackButton";

type ProductPageProps = {
    params : Promise<{
        id: string
    }>
}

export default async function ProductDetailsPage({params,} : ProductPageProps) {
    const { id } = await params

    return (
    <main className="min-h-screen bg-[#faf9f6] px-8 py-16">
      <div className="mx-auto max-w-5xl">
        <p className="font-semibold uppercase tracking-widest text-orange-600">
          NOVA COLLECTION
        </p>

        <h1 className="mt-4 text-4xl font-bold">
          Product Details
        </h1>

        <div className="mt-10 rounded-2xl bg-white p-8 shadow-sm">
          <p className="text-gray-500">
            Currently viewing product:
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {id}
          </h2>

          <p className="mt-4 text-gray-600">
            This is a dynamic product page.
            The product ID is received directly from the URL.
          </p>
        </div>
      </div>
       <BackButton />
    </main>

   
  );
}