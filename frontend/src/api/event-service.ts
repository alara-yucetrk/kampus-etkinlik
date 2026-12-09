import { apiClient } from "./client";
import type { CampusEvent } from "../types/campus-event";

export interface EventPayload {
  title: string;
  category: string;
  date: string;
  time?: string;
  location: string;
  capacity?: number;
  description: string;
}

export async function getEvents(params?: {
  search?: string;
  category?: string;
}): Promise<CampusEvent[]> {
  const query: Record<string, string> = {};
  if (params?.search && params.search.trim()) query.search = params.search.trim();
  if (params?.category && params.category.trim()) query.category = params.category.trim();
  const res = await apiClient.get<CampusEvent[]>("/events", { params: query });
  return res.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const res = await apiClient.get<CampusEvent[]>("/events/upcoming");
  return res.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const res = await apiClient.get<CampusEvent>(`/events/${id}`);
  return res.data;
}

export async function createEvent(payload: EventPayload): Promise<CampusEvent> {
  const res = await apiClient.post<CampusEvent>("/events", payload);
  return res.data;
}

export async function updateEvent(
  id: string,
  payload: Partial<EventPayload>
): Promise<CampusEvent> {
  const res = await apiClient.patch<CampusEvent>(`/events/${id}`, payload);
  return res.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await apiClient.delete(`/events/${id}`);
}
