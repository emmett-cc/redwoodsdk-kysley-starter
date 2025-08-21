"use client";

import { useState, useTransition } from "react";
import {
  startAuthentication,
  startRegistration,
} from "@simplewebauthn/browser";
import {
  finishPasskeyLogin,
  finishPasskeyRegistration,
  startPasskeyLogin,
  startPasskeyRegistration,
} from "./functions";

import { PopLink } from '@/app/components/PopLink'

export function Login() {
  const [username, setUsername] = useState("");
  const [result, setResult] = useState("");
  const [isPending, startTransition] = useTransition();

  const passkeyLogin = async () => {
    // 1. Get a challenge from the worker
    const options = await startPasskeyLogin();

    // 2. Ask the browser to sign the challenge
    const login = await startAuthentication({ optionsJSON: options });

    // 3. Give the signed challenge to the worker to finish the login process
    const success = await finishPasskeyLogin(login);

    if (!success) {
      setResult("Login failed");
    } else {
//      setResult("Login successful!");
      self.location='/protected'
    }
  };

  const passkeyRegister = async () => {
    // 1. Get a challenge from the worker
    const options = await startPasskeyRegistration(username);

    // 2. Ask the browser to sign the challenge
    const registration = await startRegistration({ optionsJSON: options });

    // 3. Give the signed challenge to the worker to finish the registration process
    const success = await finishPasskeyRegistration(username, registration);

    if (!success) {
      setResult("Registration failed");
    } else {
      setResult("Registration successful!");
    }
  };

  const handlePerformPasskeyLogin = () => {
    startTransition(() => void passkeyLogin());
  };

  const handlePerformPasskeyRegister = () => {
    startTransition(() => void passkeyRegister());
  };

  const inputClasses  = 'block w-full px-3 py-2 border rounded-lg bg-lightest text-darkest focus-outline-none focus-border-dark disabled:opacity-50 disabled:cursor-not-allowed'
  const buttonClasses = 'block w-full px-3 py-2 items-center justify-center font-medium rounded-full transition cursor-pointer mt-2 disabled:opacity-50 disabled:cursor-not-allowed'

  return (
  <>
    <style>{`
      input::placeholder {
        color: var(--color-muted);
        opacity: 1;
      }
    `}</style>

    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-lg p-6 flex flex-col items-center">

        <h2 className="text-center text-2xl font-semibold mb-6">
          Login or Create Account
        </h2>

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className={inputClasses}
        />
        <button onClick={handlePerformPasskeyLogin} disabled={isPending} className={`${buttonClasses} bg-warning text-black`}>
          {isPending ? <>...</> : "Login with passkey"}
        </button>
        <button onClick={handlePerformPasskeyRegister} disabled={isPending} className={`${buttonClasses} bg-gray text-black`}>
          {isPending ? <>...</> : "Register with passkey"}
        </button>
        {result && <div>{result}</div>}

        <div className="text-center"><br />
          <sub className="text-muted">
            By continuing, I accept the
            <PopLink href="/legal/terms">Terms of Use</PopLink>
            and acknowledge that I have read the
            <PopLink href="/legal/privacy">Privacy Policy</PopLink>
          </sub>
        </div>

      </div>
    </div>
  </>
  );
}
