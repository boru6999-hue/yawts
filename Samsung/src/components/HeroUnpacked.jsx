import React from "react";
import { Search, ShoppingCart, User } from "lucide-react";
export default function HeroUnpacked() {
  return (
    <section className="w-full bg-white">
      {/* HERO (full-bleed background image) */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: "url(/photos/home.png)",
          backgroundSize: "115% auto", // зургийг жаахан томруулсан
          backgroundPosition: "12% center", // зүүн талын box/star-аа сайн харуулна
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="h-[620px] md:h-[720px]">
          {/* TOP NAV */}
          <header className="absolute left-0 right-0 top-0 z-10">
                <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-10 py-6">
                  
                  {/* LEFT */}
                  <div className="flex items-center gap-10 flex-1 min-w-0">
                    {/* logo */}
                    <img
                      src="/photos/samsung-logo.png"
                      alt="Samsung"
                      className="h-15 w-auto"
                    />

                    {/* menu */}
                    <nav className="hidden xl:flex items-center gap-7 text-[15px] font-medium text-black/80 whitespace-nowrap">
                      <a className="hover:text-black" href="#">Shop</a>
                      <a className="hover:text-black" href="#">Mobile</a>
                      <a className="hover:text-black whitespace-nowrap" href="#">TV & AV</a>
                      <a className="hover:text-black" href="#">Appliances</a>
                      <a className="hover:text-black whitespace-nowrap" href="#">
                        Computers & Monitors
                      </a>
                      <a className="hover:text-black" href="#">Wearables</a>
                      <a className="hover:text-black" href="#">Audio</a>
                      <a className="hover:text-black" href="#">Accessories</a>
                      <a className="hover:text-black" href="#">Support</a>
                    </nav>
                  </div>

                  {/* RIGHT */}
                  <div className="flex items-center gap-6">
                    <button
                      type="button"
                      className="hidden md:flex items-center gap-3
                                h-14 w-[280px] rounded-full
                                border border-black/10 bg-white/35
                                px-6 backdrop-blur-md
                                text-black/70 hover:bg-white/45 transition"
                    >
                      <Search size={20} strokeWidth={2} />
                      <span className="text-[17px] font-medium">Search</span>
                    </button>


                    <button className="text-black/70 hover:text-black">
                      <ShoppingCart size={24} strokeWidth={2} />
                    </button>

                    <button className="text-black/70 hover:text-black">
                      <User size={24} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </header>
                      

          {/* MAIN CONTENT */}
          <div className="relative mx-auto flex h-full max-w-7xl items-center px-8">
            {/* Right aligned text block */}
            <div className="ml-auto w-full max-w-xl pt-8">
              {/* Нимгэн, нэг мөр */}
              <h1 className="whitespace-nowrap text-[44px] leading-[1.05] font-semibold tracking-tight text-black sm:text-[56px] md:text-[72px]">
                Galaxy Unpacked
              </h1>

              <p className="mt-6 text-[18px] leading-snug text-black/80 sm:text-[22px]">
                February 25, 2026 at 10:00 AM PT
                <br />
                Live on Samsung.com.
              </p>

              <button
                className="
                  mt-8 inline-flex items-center justify-center
                  rounded-full border border-black/30
                  bg-white/20 px-8 py-3
                  text-[14px] font-semibold text-black
                  backdrop-blur
                  transition
                  hover:bg-black hover:text-white hover:border-black
                  active:scale-[0.98]
                "
              >
                Reserve now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
