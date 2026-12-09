export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma" | string;

export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface CampusEvent {
  _id: string;
  title: string;
  description: string;
  date: string;
  time?: string;
  category: string;
  capacity?: number;
  quota?: number;
  location?: string;
  owner?: string;
}

export interface EventFormData {
  title: string;
  category: string;
  date: string;
  time?: string;
  location: string;
  capacity?: number;
  quota?: number;
  description: string;
}
