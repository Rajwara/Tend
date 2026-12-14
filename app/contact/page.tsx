import type { Metadata } from "next";
import { MsgForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main>
      <section className="scene contact">
        <img src="/images/foliage-corner-a.png" alt="" className="corner tl" />
        <img src="/images/foliage-corner-b.png" alt="" className="corner br" />
        <h1 className="big">
          Con<i>t</i>act
        </h1>
        <MsgForm msg="Thanks. We will reply within two working days." submit="Submit">
          <label htmlFor="c-first">
            First Name *<input id="c-first" required placeholder="Jane" />
          </label>
          <label htmlFor="c-last">
            Last Name *<input id="c-last" required placeholder="Smith" />
          </label>
          <label htmlFor="c-email">
            Email *<input id="c-email" type="email" required placeholder="Enter your email" />
          </label>
          <label htmlFor="c-phone">
            Phone Number<input id="c-phone" placeholder="+1 234 5678" />
          </label>
          <label className="full" htmlFor="c-msg">
            Message<textarea id="c-msg" placeholder="Leave your message" />
          </label>
        </MsgForm>
      </section>
    </main>
  );
}
