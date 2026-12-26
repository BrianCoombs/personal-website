import Image from "next/image"

export function HeroSection() {
  return (
    <section id="home" className="container pb-4 pt-8 md:pt-12">
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-5 md:grid-cols-[1fr_auto] md:grid-rows-[auto_auto_1fr] md:items-end md:gap-x-16">
        <Image
          src="/media/headshot.webp"
          alt="Brian Coombs"
          width={843}
          height={797}
          sizes="(min-width: 48rem) 304px, 120px"
          className="size-[clamp(5.5rem,30vw,7.5rem)] rounded-3xl border-[5px] border-dice object-cover object-[50%_20%] md:col-start-2 md:row-span-3 md:row-start-1 md:size-[clamp(13rem,24vw,19rem)] md:self-center md:rounded-[2.5rem] md:border-8"
          priority
        />
        <h1 className="font-display text-[clamp(2.25rem,12.3vw,3rem)] leading-none text-heading md:col-start-1 md:text-[clamp(3rem,7.2vw,6rem)]">
          Brian Coombs
        </h1>
        <p className="col-span-2 mt-4 max-w-xl text-lg leading-8 md:col-span-1 md:col-start-1 text-muted-foreground">
          Co-founder of <a href="https://malleable.ai" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Malleable AI</a>, passionate about helping companies and non-profits use AI to
          automate monotony and create wow moments. Love iterating quickly with customers on tools that make life easier.
        </p>
        <div className="col-span-2 mt-7 flex items-center gap-x-6 md:col-span-1 md:col-start-1 md:self-start">
          <a
            href="#projects"
            className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            View Projects
          </a>
          <a
            href="#about"
            className="text-sm font-semibold leading-6 hover:text-muted-foreground"
          >
            Learn more <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}