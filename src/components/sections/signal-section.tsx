const wordMarkClass =
  "relative inline-block px-[8px] max-[640px]:px-[4px] tracking-[inherit] leading-[1.22] text-[#13181c] border-[2px] max-[640px]:border border-[#69bdf5] rounded-[99px] bg-[rgba(233,237,241,0.74)] shadow-[0_0_0_3px_#e9edf1] max-[640px]:shadow-[0_0_0_2px_#e9edf1] whitespace-nowrap animate-[word-inline-scan_6.8s_cubic-bezier(0.65,0,0.35,1)_infinite_both] motion-reduce:animate-none"

export default function SignalSection() {
  return (
    <section
      className="grid place-items-center py-[145px] px-[max(32px,calc((100vw-1280px)/2))] max-[640px]:py-[100px] max-[640px]:px-[24px] overflow-hidden bg-[#e9edf1] text-[#15191e]"
      aria-label="Triputra Harza creative index"
    >
      <header className="w-full max-w-[860px] grid justify-items-center gap-[13px] mx-auto mb-[64px] max-[640px]:mb-[44px] text-center">
        <span className="font-mono text-[9px] tracking-[0.08em] uppercase text-[#397bb8]">
          06 / The signal
        </span>
        <p className="m-0 text-[#5f656b] text-[13px] max-[640px]:text-[10px]">
          Words that shape the work.
        </p>
      </header>
      <div
        className="relative grid justify-items-center gap-0 w-[min(920px,100%)] mx-auto font-mono text-[clamp(15px,1.82vw,24px)] leading-[1.92] tracking-[0.42em] text-center text-[rgba(20,27,33,0.34)] select-none max-[640px]:text-[clamp(10px,2.72vw,13px)] max-[640px]:leading-[2.04] max-[640px]:tracking-[0.27em] max-[640px]:scale-[1.03] max-[640px]:origin-left"
        aria-label="Animated word search"
      >
        <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
          QWE
          <span className={`${wordMarkClass} [animation-delay:0s]`}>
            TRIPUTRAHARZA
          </span>
          PLATFORM
        </p>
        <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
          RAIVOICEAGENTBVCXZQPLKM
        </p>
        <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
          YOUTUB
          <span className={`${wordMarkClass} [animation-delay:-1.1s]`}>
            WEBBUILDER
          </span>
          NELQPLK
        </p>
        <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
          WERT
          <span className={`${wordMarkClass} [animation-delay:-2.2s]`}>
            VIBECODINGIDE
          </span>
          TYQW
        </p>
        <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
          AINEWS
          <span className={`${wordMarkClass} [animation-delay:-3.3s]`}>
            FULLSTACK
          </span>
          RMBHNMK
        </p>
        <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
          G
          <span className={`${wordMarkClass} [animation-delay:-4.4s]`}>
            PRODUCTCRAFT
          </span>
          FIRMBNMK
        </p>
        <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
          HCONTENT
          <span className={`${wordMarkClass} [animation-delay:-5.5s]`}>
            SYSTEMTHINKING
          </span>
        </p>
        <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
          JCONSULTINGBWCXZZLQWER
        </p>
        <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
          KSUPPORTAGENTMNBVCXQPL
        </p>
      </div>
      <p className="max-w-[900px] mt-[58px] mx-auto mb-0 max-[640px]:mt-[38px] text-center font-mono text-[9px] max-[640px]:text-[7px] tracking-[0.08em] uppercase text-[#747b80] leading-[1.8]">
        TRIPUTRAHARZA · WEBBUILDER · VIBECODINGIDE · FULLSTACK · PRODUCTCRAFT ·
        SYSTEMTHINKING
      </p>
    </section>
  )
}
