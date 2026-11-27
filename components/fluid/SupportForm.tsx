"use client";

import { site } from "@/lib/site";

/*
  Visual match of the Squarespace form on /support (underline inputs, small
  "(required)" captions). Submitting opens the visitor's mail app addressed to
  the support inbox, since the Squarespace form backend isn't available here.
*/
export function SupportForm() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = `${data.get("fname") ?? ""} ${data.get("lname") ?? ""}`.trim();
    const body = `${data.get("message") ?? ""}\n\n— ${name} (${data.get("email") ?? ""})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Support request from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
  }

  const caption = (label: string) => (
    <span className="mt-1 flex flex-wrap items-baseline gap-x-[0.5459em] pb-[2px] text-small">
      {label}
      <span className="leading-none">(required)</span>
    </span>
  );

  const title = (label: string) => (
    <span className="flex items-baseline gap-[0.546em] pb-1 leading-[1.8]">
      <span>{label}</span>
      <span className="text-small">(required)</span>
    </span>
  );

  return (
    <form onSubmit={onSubmit} className="leading-[1.8]">
      <fieldset className="m-0 mb-5 flex flex-wrap gap-x-[10px] border-0 p-0">
        <legend className="mb-0 w-full p-0 pb-1 leading-[1.8]">Name</legend>
        <label className="grid min-w-0 flex-1">
          {caption("First Name")}
          <input name="fname" required className="form-input" autoComplete="given-name" />
        </label>
        <label className="grid min-w-0 flex-1">
          {caption("Last Name")}
          <input name="lname" required className="form-input" autoComplete="family-name" />
        </label>
      </fieldset>
      <label className="mb-5 grid">
        {title("Email")}
        <input
          name="email"
          type="email"
          required
          className="form-input"
          autoComplete="email"
        />
      </label>
      <label className="mb-5 grid">
        {title("Message")}
        <textarea name="message" required className="form-input h-[100px] resize-y" />
      </label>
      <div>
        <button type="submit" className="btn btn--medium cursor-pointer border-0">
          Submit
        </button>
      </div>
    </form>
  );
}
