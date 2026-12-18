import { createClient } from "@aws-amplifygen3/backend-client-js";

export const JOB_STATUSES = ["applied", "interview", "offer", "rejected"] as const;
export type JobStatus = (typeof JOB_STATUSES)[number];

export type Job = {
  id: number;
  company: string;
  role: string;
  link: string | null;
  status: JobStatus;
  date_applied: string; // YYYY-MM-DD
  notes: string | null;
  created_at: string;
};

export type JobInput = Omit<Job, "id" | "created_at">;

let client: ReturnType<typeof createClient<any>> | undefined;

// One client per page, created on first use. Call it only from browser code
// (effects and event handlers): the session lives in the browser.
export function backend() {
  if (!client) {
    client = createClient(
      process.env.AMPLIFY_BACKEND_URL!,
      process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY!,
    );
  }
  return client;
}

// Turn a backend error into a sentence a user can act on.
export function friendlyError(error: { code?: string; status?: number; message?: string } | null): string {
  if (!error) return "";
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return "That email or password is not right.";
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "An account with this email already exists. Try logging in.";
    case "PASSWORD_TOO_SHORT":
      return "Your password is too short. Use at least 8 characters.";
  }
  if (error.status === 0) return "Can't reach the server. Check that it is running and try again.";
  return "Something went wrong. Please try again.";
}
