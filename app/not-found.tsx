import type { Metadata } from "next";
import Link from "next/link";
import { BtnLabel } from "@/components/BtnLabel";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main>
      <section className="scene nf">
        <div>
          <h1 className="big">
            4<i>0</i>4
          </h1>
          <p>We could not find that page.</p>
          <Link className="btn" href="/">
            <BtnLabel>Back To Home</BtnLabel>
          </Link>
        </div>
      </section>
    </main>
  );
}
