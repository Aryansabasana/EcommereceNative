import Navigation from "@/components/Navigation";

type ProductPageProps = {
  searchParams: Promise<{
    search?: string,
    page?: string,
    sort?: string
  }>
}

export default async function ProductsPage({ searchParams }: ProductPageProps) {

  const params = await searchParams

  const search = params.search || "Not Provided"
  const page = params.page || "Not Provided"
  const sort = params.sort || "Not Provided"

  return (
    <main className="min-h-screen bg-[#faf9f6] px-8 py-16">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <Navigation />
      </div>
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
          NOVA COLLECTION
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          Our Products
        </h1>

        <p className="mt-4 text-gray-600">
          Explore our collection of carefully selected products.
        </p>

        <div className="mt-10 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold">
            URL Search Parameters
          </h2>

          <div className="mt-6 space-y-4">
            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">Search</p>
              <p className="mt-1 font-semibold">{search}</p>
            </div>

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">Page</p>
              <p className="mt-1 font-semibold">{page}</p>
            </div>

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">Sort</p>
              <p className="mt-1 font-semibold">{sort}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}