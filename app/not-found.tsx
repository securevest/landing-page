import Link from "next/link";
import type { Metadata } from "next";
import { display, Section } from "@/component/Section";

export const metadata: Metadata = {
  title: "Page not found",
  description: "We couldn't find the page you were looking for.",
};

const link =
  "rounded-sm text-[15px] font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B22]";

export default function NotFound() {
  return (
    <Section id="not-found">
      <div className="mx-auto flex max-w-xl flex-col items-center py-10 text-center sm:py-20">
        <p className="text-sm font-medium tabular-nums text-[#9A6200]">
          Error 404
        </p>
        <h1
          className={`${display} mt-3 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl`}
        >
          We can&apos;t find that page
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[#0F2B22]/70">
          The link may be wrong, or the page may have moved. Head back home and
          try again.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-[#0F2B22] px-7 py-3 text-[15px] font-medium text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B22] motion-reduce:transition-none"
        >
          Back to home
        </Link>

        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[#0F2B22]/70">
          <Link href="/calculator" className={link}>
            Calculator
          </Link>
          <Link href="/contact" className={link}>
            Contact us
          </Link>
          <Link href="/privacy" className={link}>
            Privacy policy
          </Link>
        </p>
      </div>
    </Section>
  );
}
