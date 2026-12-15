import Image from "next/image";

/** Fujifilm is the official sponsor of the photography contest. */
export function PhotoContestSponsor({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
        Official sponsor
      </p>
      <div className="bg-white px-3 py-2">
        <Image
          src="/events/photo-contest-2026/fujifilm.png"
          alt="Fujifilm"
          width={800}
          height={270}
          className="h-12 w-auto object-contain"
        />
      </div>
    </div>
  );
}
