import React, { createContext, useState, useContext, useEffect, useCallback, type ReactNode } from "react";
import type { CampusEvent, EventFormData } from "../types/campus-event";
import {
  getEvents,
  createEvent,
  updateEvent as apiUpdateEvent,
  deleteEvent as apiDeleteEvent,
} from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import { inputDateToApi } from "../utils/format-date";

export interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  favorites: string[];
  setFavorites: React.Dispatch<React.SetStateAction<string[]>>;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  fetchEvents: (params?: { search?: string; category?: string }) => Promise<void>;
  addEvent: (event: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  updateEvent: (id: string, updatedEvent: EventFormData) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export const EventProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Tümü");

  const fetchEvents = useCallback(async (params?: { search?: string; category?: string }) => {
    setLoading(true);
    setError("");
    try {
      const list = await getEvents(params);
      setEvents(list);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const addEvent = async (data: EventFormData) => {
    const cap = Number(data.capacity ?? data.quota);
    const created = await createEvent({
      title: data.title.trim(),
      category: data.category,
      date: inputDateToApi(data.date),
      time: data.time?.trim() || undefined,
      location: data.location.trim(),
      capacity: cap,
      description: data.description.trim(),
    });
    setEvents((prev) => [...prev, created]);
  };

  const updateEvent = async (id: string, data: EventFormData) => {
    const cap = Number(data.capacity ?? data.quota);
    const updated = await apiUpdateEvent(id, {
      title: data.title.trim(),
      category: data.category,
      date: inputDateToApi(data.date),
      time: data.time?.trim() || undefined,
      location: data.location.trim(),
      capacity: cap,
      description: data.description.trim(),
    });
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  };

  const deleteEvent = async (id: string) => {
    await apiDeleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  };

  return (
    <EventsContext.Provider
      value={{
        events,
        loading,
        error,
        favorites,
        setFavorites,
        selectedCategory,
        setSelectedCategory,
        fetchEvents,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
};

export function useEvents() {
  const value = useContext(EventsContext);
  if (!value) {
    throw new Error("useEvents bir EventProvider içinde kullanılmalıdır.");
  }
  return value;
}
