type ShopPageProps = {
    params : Promise<{
        slug : string[]
    }>
}

export default async function ShopPage({params}:ShopPageProps) {
    const {slug} = await params

     return (
    <main className="min-h-screen bg-[#faf9f6] px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <p className="font-semibold uppercase tracking-widest text-orange-600">
          NOVA SHOP
        </p>

        <h1 className="mt-4 text-4xl font-bold">
          Shop Categories
        </h1>

        <p className="mt-4 text-gray-600">
          This page demonstrates catch-all routing.
        </p>

        <div className="mt-10 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold">
            Matched URL Segments
          </h2>

          <div className="mt-5 space-y-3">
            {slug.map((segment, index) => (
              <div
                key={index}
                className="rounded-lg bg-gray-100 p-4"
              >
                <p className="text-sm text-gray-500">
                  Segment {index + 1}
                </p>

                <p className="mt-1 font-semibold capitalize">
                  {segment}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Total segments: {slug.length}
          </p>
        </div>
      </div>
    </main>
  );
}