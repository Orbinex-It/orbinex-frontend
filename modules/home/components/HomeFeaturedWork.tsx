import Link from "next/link";
import {
  ArrowUpRight,
  Package,
  Route,
  Store,
  Truck,
  MapPin,
  Quote,
} from "lucide-react";

export function HomeFeaturedWork() {
  return (
    <section
      id="featured-work"
      aria-labelledby="work-title"
      className="scroll-mt-24 bg-white px-[clamp(18px,5vw,80px)] py-[clamp(50px,6vw,100px)] text-[#201e1d] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#a42d00]"
    >
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[13px] font-semibold uppercase tracking-widest [&_span]:text-[#eb420a]">
          <span aria-hidden>//</span> Featured work
        </p>
        <div className="my-6 flex flex-wrap items-center justify-between gap-4 [&_h2]:text-[clamp(34px,3.65vw,56px)] [&_h2]:leading-[1.05] [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:uppercase [&_h2_span]:text-[#eb420a]">
          <h2 id="work-title">
            From checkout to doorstep<span>.</span>
          </h2>
          <Link
            className="group flex items-center gap-1 text-sm font-medium text-[#b83404] [&_span]:rounded-full [&_span]:border [&_span]:border-[#eb420a] [&_span]:px-6 [&_span]:py-3 hover:[&_span]:bg-[#fff4f0] [&_i]:grid [&_i]:size-12 [&_i]:place-items-center [&_i]:rounded-full [&_i]:bg-[#eb420a] [&_i]:text-white motion-safe:[&_i]:transition-transform hover:[&_i]:rotate-12"
            href="/projects"
          >
            <span>View all projects</span>
            <i>
              <ArrowUpRight aria-hidden />
            </i>
          </Link>
        </div>
        <p className="mb-10 max-w-[640px] leading-relaxed text-[#65615f]">
          ParcelFlow is an Orbinex IT design concept for online stores. See how
          a single order moves from the shop to the courier and on to the
          customer.
        </p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_.97fr] [&_strong]:block [&_strong]:text-[clamp(46px,4vw,66px)] [&_strong]:font-medium [&_strong]:tracking-tight [&_strong]:leading-none">
          <article className="flex flex-col rounded-3xl bg-[#111] bg-[radial-gradient(ellipse_95%_74%_at_100%_0%,#eb420a,#862703_38%,transparent_94%)] p-6 text-[clamp(24px,2.05vw,34px)] leading-tight tracking-tight text-white md:col-span-2 lg:col-span-1 xl:p-8 [&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:font-semibold [&_p]:pb-12">
            <Quote
              className="size-8 text-[#f65a29]"
              aria-hidden
              fill="currentColor"
            />
            <h3>Where’s my order?</h3>
            <p>
              Give shoppers one link to see where their parcel is, who’s
              delivering it and when to expect it.
            </p>
            <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/40 pt-6 [&_a]:grid [&_a]:size-11 [&_a]:place-items-center [&_a]:rounded-full [&_a]:bg-white/10">
              <div className="flex items-center gap-3 text-[15px] font-medium leading-normal tracking-normal [&_small]:block [&_small]:font-normal [&_small]:opacity-75 [&_i]:grid [&_i]:size-10 [&_i]:shrink-0 [&_i]:place-items-center [&_i]:rounded-full [&_i]:bg-[#fff0e9] [&_i]:text-[#c73805]">
                <i>
                  <Package aria-hidden />
                </i>
                <div>
                  ParcelFlow<small>Product concept</small>
                </div>
              </div>
              <Link href="/projects" aria-label="View projects">
                <ArrowUpRight aria-hidden />
              </Link>
            </div>
          </article>

          <div className="grid gap-4 md:grid-rows-[1fr_1.05fr]">
            <div className="flex flex-col rounded-3xl border border-stone-200 p-6 xl:p-8 [&_h3]:mb-12 [&_h3]:text-[15px] [&_strong]:mt-auto [&_span]:text-[.54em] [&_span]:text-[#eb420a]">
              <h3>Sample order · Out for delivery</h3>
              <strong>
                03<span> / 04</span>
              </strong>
              <div
                aria-hidden
                className="mt-5 h-2 rounded-full bg-stone-100 before:block before:h-full before:w-3/4 before:rounded-full before:bg-[#eb420a]"
              />
            </div>
            <article className="flex flex-col rounded-3xl border border-stone-200 bg-[#faf8f7] p-6 xl:p-8 [&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:mb-6 [&_p]:text-stone-600">
              <Quote
                className="size-8 text-[#f65a29]"
                aria-hidden
                fill="currentColor"
              />
              <h3>Which orders need attention?</h3>
              <p>
                Spot late pickups and failed deliveries before customers have to
                ask.
              </p>
              <div className="mt-auto flex items-center gap-3 text-[15px] font-medium leading-normal tracking-normal [&_small]:block [&_small]:font-normal [&_small]:opacity-75 [&_i]:grid [&_i]:size-10 [&_i]:shrink-0 [&_i]:place-items-center [&_i]:rounded-full [&_i]:bg-[#fff0e9] [&_i]:text-[#c73805]">
                <i>
                  <Store aria-hidden />
                </i>
                <div>
                  Merchant dashboard<small>Web application</small>
                </div>
              </div>
            </article>
          </div>

          <div className="grid grid-rows-[1fr_auto_auto] gap-4">
            <div className="relative flex min-h-[278px] items-end overflow-hidden rounded-3xl border border-stone-200 bg-[#f6f6f6] bg-[linear-gradient(#dedede60_1px,transparent_1px),linear-gradient(90deg,#dedede60_1px,transparent_1px)] bg-size-[26px_26px] p-3">
              <div
                className="absolute left-1/2 top-[8%] aspect-square w-[76%] max-w-[320px] -translate-x-1/2 rounded-full bg-[#eee] [background-image:radial-gradient(circle_at_68%_55%,white,transparent_65%),radial-gradient(#999_1px,transparent_1.3px)] [background-size:auto,4px_4px] shadow-[inset_14px_3px_34px_#0002] before:absolute before:inset-x-[-8%] before:inset-y-[35%] before:-rotate-[26deg] before:rounded-[50%] before:border before:border-[#eb420aa0] [&_svg]:absolute [&_svg]:right-[14%] [&_svg]:top-[16%] [&_svg]:size-[16%] [&_svg]:text-white"
                aria-hidden
              >
                <MapPin fill="#eb420a" />
              </div>
              <div className="relative w-full rounded-xl bg-white p-3 shadow-sm flex items-center gap-3 text-[15px] font-medium leading-normal tracking-normal [&_small]:block [&_small]:font-normal [&_small]:opacity-75 [&_i]:grid [&_i]:size-10 [&_i]:shrink-0 [&_i]:place-items-center [&_i]:rounded-full [&_i]:bg-[#fff0e9] [&_i]:text-[#c73805]">
                <i>
                  <Route aria-hidden />
                </i>
                <div>
                  Live route view<small>Customer tracking page</small>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-3xl bg-linear-to-br from-[#eb420a] to-[#cb3503] p-6 text-sm text-white xl:p-8 [&_strong]:mb-2 [&_i]:grid [&_i]:size-12 [&_i]:place-items-center [&_i]:rounded-full [&_i]:bg-white [&_i]:text-[#eb420a]">
              <div>
                <strong>03</strong>Connected views
              </div>
              <i>
                <Truck aria-hidden />
              </i>
            </div>
            <Link
              href="/contact"
              className="flex items-center gap-4 rounded-xl border border-stone-200 px-5 py-3 text-sm hover:bg-[#fff4f0] [&_span]:size-3 [&_span]:rounded-full [&_span]:bg-[#eb420a] [&_span]:ring-4 [&_span]:ring-[#fff0eb] [&_svg]:ml-auto"
            >
              <span />
              Discuss your project
              <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
