"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
    const router = useRouter();

    return (
        <button onClick={() => router.back()}
        className="mt-6 cursor-pointer rounded-full bg-[#242424] px-6 py-3 font-semibold text-white hover:bg-orange-600">
            Go Back
        </button>
    )
}