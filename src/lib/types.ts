export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  notifyOnScore: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = { error: string };

export const DISCLAIMER =
  "Yearmark adds a lifestyle score from a published point table. The total is not a biological age, not a diagnosis, and not medical advice.";
