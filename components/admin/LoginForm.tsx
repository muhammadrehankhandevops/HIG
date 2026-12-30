"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";
import { button, field, label } from "./styles";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, { error: "", email: "" });

  return (
    <form action={action} className="mt-7 flex flex-col gap-5">
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="username" defaultValue={state.email} className={`${field} h-[52px]`} />
      </div>
      <div>
        <label htmlFor="password" className={label}>
          Password
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className={`${field} h-[52px]`} />
      </div>
      {state.error && (
        <p role="alert" className="text-[14.5px] font-semibold text-[#ffb3a5]">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${button.gold} !h-[52px]`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
