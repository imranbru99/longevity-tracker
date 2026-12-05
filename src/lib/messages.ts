export function queryError(code: string | undefined) {
  if (code === "confirm") return "Tick the confirmation box before removing this.";
  if (code === "self") return "You cannot delete the account you are signed in with.";
  if (code === "last-admin") return "Keep at least one admin account.";
  if (code === "description") return "Write a role description of at least a sentence.";
  if (code === "admin-empty") return "The admin role needs at least one permission on file.";
  if (code === "email") return "Enter a valid support email.";
  if (code === "entry") return "Choose a score sheet to queue.";
  if (code === "fields") return "Fill the required fields.";
  return "";
}
