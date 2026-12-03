type StorePageProps = {
    params : Promise<{
        slug? : string[]
    }>
}

export default async function StorePage({params}:StorePageProps) {
    const {slug} = await params

      return (
    <main className="min-h-screen bg-[#faf9f6] px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <p className="font-semibold uppercase tracking-widest text-orange-600">
          NOVA STORE
        </p>

        <h1 className="mt-4 text-4xl font-bold">
          Store Explorer
        </h1>

        <p className="mt-4 text-gray-600">
          This page demonstrates optional catch-all routing.
        </p>

        <div className="mt-10 rounded-2xl bg-white p-8 shadow-sm">
          {slug ? (
            <>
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
            </>
          ) : (
            <div>
              <h2 className="text-xl font-semibold">
                Welcome to NOVA Store
              </h2>

              <p className="mt-3 text-gray-500">
                No additional category segments were provided.
              </p>
            </div>
          )}

          <p className="mt-6 text-sm text-gray-500">
            Total segments: {slug?.length ?? 0}
          </p>
        </div>
      </div>
    </main>
  );    
}