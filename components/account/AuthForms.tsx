"use client";

import { FormEvent, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { useCarsStore } from "@/store/useCarsStore";

const roles = [
  { label: "I want to buy", value: "buyer" },
  { label: "I want to sell", value: "seller" }
];

export default function AuthForms() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const registerUser = useCarsStore((state) => state.registerUser);
  const loginUser = useCarsStore((state) => state.loginUser);
  const loginWithGoogle = useCarsStore((state) => state.loginWithGoogle);
  const currentUser = useCarsStore((state) => state.currentUser);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    role: "buyer"
  });
  const [loginState, setLoginState] = useState({
    email: "",
    phone: ""
  });
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { success, message } = registerUser({
      name: formState.name,
      email: formState.email,
      phone: formState.phone,
      city: formState.city,
      role: formState.role as "buyer" | "seller"
    });
    setFeedback(message);
    if (success) {
      setMode("login");
    }
  };

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { success, message } = loginUser({
      email: loginState.email,
      phone: loginState.phone
    });
    setFeedback(message);
    if (success) {
      setLoginState({ email: "", phone: "" });
    }
  };

  if (currentUser) {
    return null;
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="text-sm text-slate-600">
            {mode === "login"
              ? "Sign in to manage favorites, listings, and conversations."
              : "Register to list cars, save favorites, and chat with sellers."}
          </p>
        </div>
        <div className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          Secure authentication
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setMode("login")}
          className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${
            mode === "login"
              ? "bg-primary text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setMode("register")}
          className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${
            mode === "register"
              ? "bg-primary text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          Register
        </button>
      </div>

      {feedback && (
        <div className="mt-4 rounded-xl bg-primary/10 px-4 py-3 text-sm text-primary">
          {feedback}
        </div>
      )}

      {mode === "register" ? (
        <form className="mt-4 grid gap-3" onSubmit={handleRegister}>
          <Input
            label="Full name"
            value={formState.name}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, name: event.currentTarget.value }))
            }
            required
          />
          <Input
            label="Email"
            type="email"
            value={formState.email}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, email: event.currentTarget.value }))
            }
            required
          />
          <Input
            label="Phone"
            value={formState.phone}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, phone: event.currentTarget.value }))
            }
            placeholder="+1 (555) 123-4567"
            required
          />
          <Input
            label="City"
            value={formState.city}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, city: event.currentTarget.value }))
            }
            required
          />
          <Select
            label="Role"
            options={roles}
            value={formState.role}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, role: event.currentTarget.value }))
            }
          />
          <Button type="submit" fullWidth className="mt-2">
            Create account
          </Button>
        </form>
      ) : (
        <form className="mt-4 grid gap-3" onSubmit={handleLogin}>
          <Input
            label="Email"
            type="email"
            value={loginState.email}
            onChange={(event) =>
              setLoginState((prev) => ({ ...prev, email: event.currentTarget.value }))
            }
            placeholder="you@example.com"
          />
          <Input
            label="Phone"
            value={loginState.phone}
            onChange={(event) =>
              setLoginState((prev) => ({ ...prev, phone: event.currentTarget.value }))
            }
            placeholder="+1 (555) 123-4567"
          />
          <p className="text-xs text-slate-500">
            Enter your email or phone number. We will send you a secure link to
            complete login.
          </p>
          <Button type="submit" fullWidth>
            Continue
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => loginWithGoogle()}
            fullWidth
          >
            Continue with Google
          </Button>
        </form>
      )}
    </section>
  );
}
