import React from "react";

export default function SecondHero() {
  return (
    <section className="w-full mt-10 md:mt-14">
      <div
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: "url(/photos/second.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* height */}
        <div className="mx-auto flex h-[620px] max-w-screen-2xl items-end px-10 pb-14 md:h-[720px]">
          
          {/* Buttons only */}
          <div className="flex items-center gap-6">
            <button
              className="
                text-white text-[15px] font-medium
                underline underline-offset-4
                hover:text-white/80 transition
              "
            >
              Learn more
            </button>

            <button
              className="
                rounded-full border border-white/40
                px-6 py-2.5
                text-white text-[14px] font-semibold
                backdrop-blur
                hover:bg-white hover:text-black hover:border-white
                transition
              "
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
