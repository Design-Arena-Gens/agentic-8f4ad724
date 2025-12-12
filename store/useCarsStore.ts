"use client";

import { create } from "zustand";
import {
  Car,
  CarStatus,
  Message,
  Notification,
  SearchFilters,
  UserProfile
} from "@/lib/types";
import { categories, featuredCars } from "@/lib/data";
import { buildSearchSuggestions, filterCars } from "@/lib/filters";

const DEFAULT_FILTERS: SearchFilters = {
  query: "",
  sort: "newest"
};

const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `id-${Math.random().toString(36).slice(2, 11)}`;
};

const defaultAdmin: UserProfile = {
  id: "admin-1",
  name: "Avery Morgan",
  email: "admin@velocityauto.com",
  phone: "+1 (415) 555-4000",
  avatar:
    "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=300&q=80",
  city: "San Francisco, CA",
  role: "admin",
  favorites: [],
  listings: [],
  createdAt: new Date().toISOString()
};

type RegisterPayload = {
  name: string;
  email: string;
  phone: string;
  city: string;
  role: "buyer" | "seller";
};

type LoginPayload = {
  email?: string;
  phone?: string;
};

type CreateListingPayload = {
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: Car["fuel"];
  gearbox: Car["gearbox"];
  bodyType: Car["bodyType"];
  engine: string;
  color: string;
  condition: Car["condition"];
  city: string;
  description: string;
  images: string[];
};

type CarsState = {
  cars: Car[];
  filters: SearchFilters;
  suggestions: string[];
  users: UserProfile[];
  currentUser: UserProfile | null;
  chatMessages: Record<string, Message[]>;
  notifications: Notification[];
  activeRoomId: string | null;
  categories: typeof categories;
  initialize: () => void;
  getFilteredCars: () => Car[];
  setFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  getCarById: (id: string) => Car | undefined;
  toggleFavorite: (carId: string) => void;
  isFavorite: (carId: string) => boolean;
  registerUser: (payload: RegisterPayload) => { success: boolean; message: string };
  loginUser: (payload: LoginPayload) => { success: boolean; message: string };
  loginWithGoogle: () => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  createListing: (
    payload: CreateListingPayload
  ) => { success: boolean; message: string };
  updateListingStatus: (
    carId: string,
    status: CarStatus
  ) => { success: boolean; message: string };
  addNotification: (title: string, message: string) => void;
  removeNotification: (id: string) => void;
  addIncomingMessage: (message: Message) => void;
  sendLocalMessage: (message: Message) => void;
  setActiveRoom: (roomId: string | null) => void;
};

export const useCarsStore = create<CarsState>((set, get) => ({
  cars: featuredCars,
  filters: DEFAULT_FILTERS,
  suggestions: [],
  users: [defaultAdmin],
  currentUser: null,
  chatMessages: {},
  notifications: [],
  activeRoomId: null,
  categories,
  initialize: () => {
    const { cars } = get();
    if (cars.length === 0) {
      set({ cars: featuredCars });
    }
  },
  getFilteredCars: () => {
    const { cars, filters } = get();
    return filterCars(
      cars.filter((car) => car.status !== "sold"),
      filters
    );
  },
  setFilters: (filters) => {
    set((state) => {
      const nextFilters = { ...state.filters, ...filters };
      const suggestions = buildSearchSuggestions(state.cars, nextFilters.query);
      return { filters: nextFilters, suggestions };
    });
  },
  resetFilters: () => {
    set({
      filters: DEFAULT_FILTERS,
      suggestions: []
    });
  },
  getCarById: (id) => {
    return get().cars.find((car) => car.id === id);
  },
  toggleFavorite: (carId) => {
    const { currentUser } = get();
    if (!currentUser) {
      get().addNotification("Login required", "Please sign in to favorite cars.");
      return;
    }

    const updatedFavorites = currentUser.favorites.includes(carId)
      ? currentUser.favorites.filter((fav) => fav !== carId)
      : [...currentUser.favorites, carId];

    set((state) => ({
      currentUser: { ...state.currentUser!, favorites: updatedFavorites },
      users: state.users.map((user) =>
        user.id === currentUser.id ? { ...user, favorites: updatedFavorites } : user
      )
    }));
  },
  isFavorite: (carId) => {
    const { currentUser } = get();
    return currentUser ? currentUser.favorites.includes(carId) : false;
  },
  registerUser: (payload) => {
    const { users } = get();
    if (users.some((user) => user.email === payload.email)) {
      return { success: false, message: "An account with this email already exists." };
    }

    const newUser: UserProfile = {
      id: generateId(),
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
        payload.name
      )}`,
      city: payload.city,
      role: payload.role,
      favorites: [],
      listings: [],
      createdAt: new Date().toISOString()
    };

    set((state) => ({
      users: [...state.users, newUser],
      currentUser: newUser
    }));

    get().addNotification("Welcome aboard!", "Your profile has been created.");
    return { success: true, message: "Registration successful." };
  },
  loginUser: ({ email, phone }) => {
    if (!email && !phone) {
      return { success: false, message: "Please provide your email or phone number." };
    }

    const user = get().users.find((candidate) => {
      if (email && candidate.email.toLowerCase() === email.toLowerCase()) {
        return true;
      }
      if (phone && candidate.phone === phone) {
        return true;
      }
      return false;
    });

    if (!user) {
      return { success: false, message: "No account found. Please register first." };
    }

    set({ currentUser: user });
    get().addNotification("Welcome back!", `Signed in as ${user.name}.`);
    return { success: true, message: "Login successful." };
  },
  loginWithGoogle: () => {
    const email = "demo.google@velocityauto.com";
    const existingUser = get().users.find(
      (user) => user.email.toLowerCase() === email
    );

    if (existingUser) {
      set({ currentUser: existingUser });
      get().addNotification("Welcome back!", "Signed in with Google demo account.");
      return;
    }

    const newUser: UserProfile = {
      id: generateId(),
      name: "Google User",
      email,
      phone: "+1 (000) 000-0000",
      avatar:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80",
      city: "Mountain View, CA",
      role: "buyer",
      favorites: [],
      listings: [],
      createdAt: new Date().toISOString()
    };

    set((state) => ({
      users: [...state.users, newUser],
      currentUser: newUser
    }));

    get().addNotification("Signed in with Google", "Demo Google account connected.");
  },
  logout: () => {
    set({ currentUser: null, activeRoomId: null });
  },
  updateProfile: (updates) => {
    const { currentUser } = get();
    if (!currentUser) return;

    const updatedUser = { ...currentUser, ...updates };

    set((state) => ({
      currentUser: updatedUser,
      users: state.users.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    }));

    get().addNotification("Profile updated", "Your profile changes are saved.");
  },
  createListing: (payload) => {
    const { currentUser } = get();
    if (!currentUser) {
      return {
        success: false,
        message: "Please sign in to post a car."
      };
    }

    const newCar: Car = {
      id: generateId(),
      make: payload.make,
      model: payload.model,
      year: payload.year,
      price: payload.price,
      mileage: payload.mileage,
      fuel: payload.fuel,
      gearbox: payload.gearbox,
      bodyType: payload.bodyType,
      engine: payload.engine,
      color: payload.color,
      condition: payload.condition,
      city: payload.city,
      description: payload.description,
      images: payload.images,
      status: "pending",
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      sellerPhone: currentUser.phone,
      sellerEmail: currentUser.email,
      createdAt: new Date().toISOString()
    };

    set((state) => ({
      cars: [newCar, ...state.cars],
      users: state.users.map((user) =>
        user.id === currentUser.id
          ? { ...user, listings: [newCar.id, ...user.listings] }
          : user
      ),
      currentUser: {
        ...state.currentUser!,
        listings: [newCar.id, ...state.currentUser!.listings]
      }
    }));

    get().addNotification(
      "Listing submitted",
      "Your car is pending admin approval."
    );

    return { success: true, message: "Listing created and awaits approval." };
  },
  updateListingStatus: (carId, status) => {
    const { currentUser, cars, users } = get();
    if (!currentUser || currentUser.role !== "admin") {
      return {
        success: false,
        message: "Only administrators can change listing statuses."
      };
    }

    const targetCar = cars.find((car) => car.id === carId);
    if (!targetCar) {
      return { success: false, message: "Listing not found." };
    }

    set((state) => ({
      cars: state.cars.map((car) =>
        car.id === carId
          ? {
              ...car,
              status
            }
          : car
      )
    }));

    const seller = users.find((user) => user.id === targetCar.sellerId);
    if (seller) {
      const statusCopy =
        status === "available"
          ? "approved"
          : status === "pending"
          ? "moved back to pending"
          : "rejected";
      get().addNotification(
        "Seller notified",
        `${seller.name} has been notified their listing is ${statusCopy}.`
      );
    }

    return { success: true, message: `Listing updated to ${status}.` };
  },
  addNotification: (title, message) => {
    const notification: Notification = {
      id: generateId(),
      title,
      message,
      createdAt: new Date().toISOString()
    };

    set((state) => ({
      notifications: [...state.notifications, notification]
    }));
  },
  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((note) => note.id !== id)
    }));
  },
  addIncomingMessage: (message) => {
    set((state) => {
      const existing = state.chatMessages[message.roomId] || [];
      if (existing.some((item) => item.id === message.id)) {
        return {};
      }
      const updatedMessages = {
        ...state.chatMessages,
        [message.roomId]: [...existing, message]
      };

      if (
        state.activeRoomId !== message.roomId ||
        state.currentUser?.id !== message.senderId
      ) {
        return {
          chatMessages: updatedMessages,
          notifications: [
            ...state.notifications,
            {
              id: generateId(),
              title: "New chat message",
              message: `${message.senderName}: ${message.content}`,
              createdAt: new Date().toISOString()
            }
          ]
        };
      }

      return {
        chatMessages: updatedMessages
      };
    });
  },
  sendLocalMessage: (message) => {
    set((state) => {
      const existing = state.chatMessages[message.roomId] || [];
      if (existing.some((item) => item.id === message.id)) {
        return {};
      }
      return {
        chatMessages: {
          ...state.chatMessages,
          [message.roomId]: [...existing, message]
        }
      };
    });
  },
  setActiveRoom: (roomId) => {
    set((state) => ({
      activeRoomId: roomId,
      notifications: roomId
        ? state.notifications.filter(
            (notification) => !notification.message.includes(roomId)
          )
        : state.notifications
    }));
  }
}));
