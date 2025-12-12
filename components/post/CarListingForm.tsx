"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { useCarsStore } from "@/store/useCarsStore";
import { BodyType, Condition, FuelType, Gearbox } from "@/lib/types";

const fuelOptions = [
  { label: "Gasoline", value: "Gasoline" },
  { label: "Diesel", value: "Diesel" },
  { label: "Electric", value: "Electric" },
  { label: "Hybrid", value: "Hybrid" }
];

const gearboxOptions = [
  { label: "Automatic", value: "Automatic" },
  { label: "Manual", value: "Manual" }
];

const conditionOptions = [
  { label: "New", value: "New" },
  { label: "Used", value: "Used" },
  { label: "Certified", value: "Certified" }
];

const bodyOptions = [
  { label: "SUV", value: "SUV" },
  { label: "Sedan", value: "Sedan" },
  { label: "Luxury", value: "Luxury" },
  { label: "Sports", value: "Sports" },
  { label: "Electric", value: "Electric" }
];

type UploadImage = {
  src: string;
  name: string;
};

type ListingFormState = {
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: FuelType;
  gearbox: Gearbox;
  bodyType: BodyType;
  engine: string;
  color: string;
  condition: Condition;
  city: string;
  description: string;
};

export default function CarListingForm() {
  const currentUser = useCarsStore((state) => state.currentUser);
  const createListing = useCarsStore((state) => state.createListing);
  const addNotification = useCarsStore((state) => state.addNotification);
  const [uploading, setUploading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<UploadImage[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [formState, setFormState] = useState<ListingFormState>({
    make: "",
    model: "",
    year: new Date().getFullYear(),
    price: 0,
    mileage: 0,
    fuel: "Gasoline",
    gearbox: "Automatic",
    bodyType: "Sedan",
    engine: "",
    color: "",
    condition: "Certified",
    city: "",
    description: ""
  });

  const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const previews: UploadImage[] = [];
    for (const file of Array.from(files)) {
      const base64 = await readFileAsDataUrl(file);
      previews.push({ src: base64, name: file.name });
    }
    setUploadedImages((prev) => [...prev, ...previews]);
    setUploading(false);
  };

  const readFileAsDataUrl = (file: File) => {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!currentUser) {
      setFeedback("Please sign in to post a listing.");
      addNotification(
        "Sign in required",
        "Create or login to your account to post a new listing."
      );
      return;
    }
    if (uploadedImages.length === 0) {
      setFeedback("Add at least one photo to showcase your vehicle.");
      return;
    }

    const result = createListing({
      ...formState,
      images: uploadedImages.map((item) => item.src)
    });
    setFeedback(result.message);
    if (result.success) {
      setUploadedImages([]);
      setFormState({
        make: "",
        model: "",
        year: new Date().getFullYear(),
        price: 0,
        mileage: 0,
        fuel: "Gasoline",
        gearbox: "Automatic",
        bodyType: "Sedan",
        engine: "",
        color: "",
        condition: "Certified",
        city: "",
        description: ""
      });
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <header className="flex flex-col gap-2 border-b border-slate-200 pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Post a car for sale
          </h2>
          <p className="text-sm text-slate-600">
            Provide detailed information to attract serious buyers. Listings
            require admin approval before going live.
          </p>
        </div>
        <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          Step 1 of 1 — submit details
        </div>
      </header>

      {feedback && (
        <div className="mt-4 rounded-xl bg-primary/10 px-4 py-3 text-sm text-primary">
          {feedback}
        </div>
      )}

      <form className="mt-5 grid gap-6" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Make"
            value={formState.make}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, make: event.currentTarget.value }))
            }
            required
          />
          <Input
            label="Model"
            value={formState.model}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                model: event.currentTarget.value
              }))
            }
            required
          />
          <Input
            label="Year"
            type="number"
            value={formState.year}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                year: Number(event.currentTarget.value)
              }))
            }
            required
          />
          <Input
            label="Price (USD)"
            type="number"
            value={formState.price}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                price: Number(event.currentTarget.value)
              }))
            }
            required
          />
          <Input
            label="Mileage (mi)"
            type="number"
            value={formState.mileage}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                mileage: Number(event.currentTarget.value)
              }))
            }
            required
          />
          <Input
            label="Engine size"
            placeholder="e.g. 3.0L Twin-Turbo"
            value={formState.engine}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                engine: event.currentTarget.value
              }))
            }
            required
          />
          <Input
            label="Exterior color"
            value={formState.color}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                color: event.currentTarget.value
              }))
            }
            required
          />
          <Input
            label="City"
            value={formState.city}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                city: event.currentTarget.value
              }))
            }
            required
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Select
            label="Fuel type"
            options={fuelOptions}
            value={formState.fuel}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                fuel: event.currentTarget.value as FuelType
              }))
            }
          />
          <Select
            label="Gearbox"
            options={gearboxOptions}
            value={formState.gearbox}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                gearbox: event.currentTarget.value as Gearbox
              }))
            }
          />
          <Select
            label="Condition"
            options={conditionOptions}
            value={formState.condition}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                condition: event.currentTarget.value as Condition
              }))
            }
          />
          <Select
            label="Body type"
            options={bodyOptions}
            value={formState.bodyType}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                bodyType: event.currentTarget.value as BodyType
              }))
            }
          />
        </div>

        <Textarea
          label="Description"
          placeholder="Tell buyers about the vehicle history, upgrades, and standout features..."
          value={formState.description}
          onChange={(event) =>
            setFormState((prev) => ({
              ...prev,
              description: event.currentTarget.value
            }))
          }
          required
        />

        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-700">
            Upload photos
          </label>
          <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-sm text-slate-600">
              Drag and drop or select up to 8 images showcasing the car interior
              and exterior.
            </p>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="text-sm"
            />
            {uploading && <p className="text-sm text-primary">Uploading...</p>}
          </div>

          {uploadedImages.length > 0 && (
            <div className="grid gap-3 md:grid-cols-4">
              {uploadedImages.map((image) => (
                <div
                  key={image.name + image.src}
                  className="overflow-hidden rounded-2xl border border-slate-200"
                >
                  <img
                    src={image.src}
                    alt={image.name}
                    className="h-40 w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <p>
            Listings go live after a quick quality check by our moderation
            team. You will be notified once approved.
          </p>
          <Button type="submit" className="px-8">
            Submit listing
          </Button>
        </div>
      </form>
    </section>
  );
}
