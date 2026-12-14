"use client";

import { useState } from "react";
import { BtnLabel } from "./BtnLabel";

// Front-end only: these show a thank-you message. Connect an email service or
// a route handler (app/api/...) to actually store or send submissions.

export function SubscribeForm({ msg, inputId }: { msg: string; inputId: string }) {
  const [ok, setOk] = useState("");
  return (
    <>
      <form
        className="sub-form"
        onSubmit={(e) => {
          e.preventDefault();
          setOk(msg);
          e.currentTarget.reset();
        }}
      >
        <input id={inputId} type="email" required placeholder="Enter your email" aria-label="Email" />
        <button className="btn">
          <BtnLabel>Submit</BtnLabel>
        </button>
      </form>
      <p className="sub-ok">{ok}</p>
    </>
  );
}

export function MsgForm({ msg, submit, children }: { msg: string; submit: string; children: React.ReactNode }) {
  const [ok, setOk] = useState("");
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        setOk(msg);
        e.currentTarget.reset();
      }}
    >
      {children}
      <div className="act">
        <button className="btn">
          <BtnLabel>{submit}</BtnLabel>
        </button>
      </div>
      <p className="form-ok">{ok}</p>
    </form>
  );
}
