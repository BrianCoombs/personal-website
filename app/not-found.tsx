import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page not found | Brian Coombs",
}

export default function NotFound() {
  return (
    <div className="container py-24 sm:py-32">
      <h1 className="font-display text-4xl leading-tight text-heading sm:text-5xl">There&apos;s nothing at this address.</h1>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-lg text-primary underline underline-offset-4">
        Go to the home page
      </Link>
    </div>
  )
}
