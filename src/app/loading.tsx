const shimmerBarClass =
  "block bg-[linear-gradient(100deg,#121b25,#1c2b3b,#121b25)] bg-size-[200%_100%] animate-[shimmer_1.25s_ease-in-out_infinite]"

export default function Loading() {
  return (
    <main
      className="min-h-screen bg-ink py-[30px] px-[max(24px,calc((100vw-1280px)/2))] overflow-hidden"
      aria-label="Loading page"
      role="status"
    >
      <div className="flex justify-between border-b border-line pb-[22px]">
        <i className={`${shimmerBarClass} w-[72px] h-[14px] rounded-[8px]`} />
        <i
          className={`${shimmerBarClass} w-[245px] h-[14px] rounded-[8px] max-[700px]:hidden`}
        />
        <i className={`${shimmerBarClass} w-[72px] h-[14px] rounded-[8px]`} />
      </div>
      <section className="pt-[15vh] pb-[90px]">
        <p className={`${shimmerBarClass} w-[130px] h-[11px]`} />
        <h1
          className={`${shimmerBarClass} w-[min(670px,90%)] h-[clamp(45px,7vw,110px)] my-[16px] rounded-[8px]`}
        />
        <h1
          className={`${shimmerBarClass} w-[min(490px,76%)] h-[clamp(45px,7vw,110px)] my-[16px] rounded-[8px]`}
        />
        <div className="grid gap-[8px] w-[350px] max-w-full mt-[38px]">
          <i className={`${shimmerBarClass} h-[11px] rounded-[5px]`} />
          <i className={`${shimmerBarClass} h-[11px] rounded-[5px]`} />
          <i className={`${shimmerBarClass} h-[11px] rounded-[5px] w-[61%]`} />
        </div>
      </section>
      <div className="grid grid-cols-3 max-[700px]:grid-cols-1 gap-[14px]">
        <i className={`${shimmerBarClass} h-[190px] border border-line`} />
        <i
          className={`${shimmerBarClass} h-[190px] border border-line max-[700px]:hidden`}
        />
        <i
          className={`${shimmerBarClass} h-[190px] border border-line max-[700px]:hidden`}
        />
      </div>
    </main>
  )
}
