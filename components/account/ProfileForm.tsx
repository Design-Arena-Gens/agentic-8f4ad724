"use client";

import { FormEvent, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { useCarsStore } from "@/store/useCarsStore";

export default function ProfileForm() {
  const currentUser = useCarsStore((state) => state.currentUser);
  const updateProfile = useCarsStore((state) => state.updateProfile);

  const [formState, setFormState] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: currentUser?.phone || "",
    city: currentUser?.city || "",
    bio: ""
  });

  if (!currentUser) {
    return null;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateProfile({
      name: formState.name,
      email: formState.email,
      phone: formState.phone,
      city: formState.city
    });
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Profile information
          </h3>
          <p className="text-sm text-slate-600">
            Keep your contact details up to date for seamless transactions.
          </p>
        </div>
        <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {currentUser.role.toUpperCase()} ACCOUNT
        </div>
      </div>

      <form className="mt-5 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <Input
          label="Full name"
          value={formState.name}
          onChange={(event) =>
            setFormState((prev) => ({ ...prev, name: event.currentTarget.value }))
          }
          required
        />
        <Input
          label="Email address"
          type="email"
          value={formState.email}
          onChange={(event) =>
            setFormState((prev) => ({ ...prev, email: event.currentTarget.value }))
          }
          required
        />
        <Input
          label="Phone number"
          value={formState.phone}
          onChange={(event) =>
            setFormState((prev) => ({ ...prev, phone: event.currentTarget.value }))
          }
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
        <div className="md:col-span-2">
          <Textarea
            label="Bio (optional)"
            placeholder="Share a brief introduction with buyers and sellers..."
            value={formState.bio}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, bio: event.currentTarget.value }))
            }
          />
        </div>
        <div className="md:col-span-2 flex justify-end">
          <Button type="submit" className="px-8">
            Save changes
          </Button>
        </div>
      </form>
    </section>
  );
}
