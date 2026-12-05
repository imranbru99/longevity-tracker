"use client";

import { useActionState } from "react";
import { updateProfile, changePassword } from "@/server/account-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import { saveScore } from "@/server/score-actions";
import { isoDate } from "@/lib/dates";
import type { FormState } from "@/lib/types";

const initial: FormState = { error: "" };

function Alert({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="note-bad" role="alert">
      {error}
    </p>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Opening…" : "Open a sheet"}
      </button>
    </form>
  );
}

export function ContactForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label>
        Subject
        <input name="subject" required />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={10} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export function ScoreForm({
  score,
  owners,
  canAssign,
  defaultOwnerId,
  returnTo,
}: {
  score?: {
    id: string;
    sleepHours: number;
    exerciseDays: number;
    smoking: boolean;
    alcoholDays: number;
    recordedOn: Date;
    note: string;
    userId: string;
  };
  owners: Array<{ id: string; name: string; email: string }>;
  canAssign: boolean;
  defaultOwnerId: string;
  returnTo: "desk" | "admin";
}) {
  const [state, action, pending] = useActionState(saveScore, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {score ? <input type="hidden" name="id" value={score.id} /> : null}
      <input type="hidden" name="returnTo" value={returnTo} />
      {canAssign ? (
        <label>
          Person
          <select name="ownerId" defaultValue={score?.userId || defaultOwnerId}>
            {owners.map((owner) => (
              <option key={owner.id} value={owner.id}>
                {owner.name} · {owner.email}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <input type="hidden" name="ownerId" value={defaultOwnerId} />
      )}
      <div className="inline-fields">
        <label>
          Sleep hours
          <input name="sleepHours" type="number" min={0} max={24} step="0.1" required defaultValue={score?.sleepHours ?? 7} />
        </label>
        <label>
          Exercise days this week
          <input name="exerciseDays" type="number" min={0} max={7} step="1" required defaultValue={score?.exerciseDays ?? 0} />
        </label>
      </div>
      <div className="inline-fields">
        <label>
          Smoking
          <select name="smoking" defaultValue={score ? (score.smoking ? "yes" : "no") : "no"}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </label>
        <label>
          Alcohol days this week
          <input name="alcoholDays" type="number" min={0} max={7} step="1" required defaultValue={score?.alcoholDays ?? 0} />
        </label>
      </div>
      <label>
        Date
        <input name="recordedOn" type="date" required defaultValue={score ? isoDate(score.recordedOn) : isoDate(new Date())} />
      </label>
      <label>
        Note
        <textarea name="note" defaultValue={score?.note || ""} maxLength={500} placeholder="Optional. A walk, a late night, a week away." />
      </label>
      <p className="muted">Points are added from the published table when you save. 7 or more sleep hours = 2 points.</p>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : score ? "Save sheet" : "Score this sheet"}
      </button>
    </form>
  );
}

export function ProfileForm({
  user,
}: {
  user: { name: string; phone: string; address: string; notifyOnScore: boolean; email: string };
}) {
  const [state, action, pending] = useActionState(updateProfile, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" required defaultValue={user.name} />
      </label>
      <label>
        Email
        <input value={user.email} readOnly />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user.phone} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={user.address} />
      </label>
      <label className="check-list">
        <span style={{ display: "flex", gap: "0.5rem" }}>
          <input type="checkbox" name="notifyOnScore" defaultChecked={user.notifyOnScore} />
          Notify me when a SCORE_LIFE job confirms a sheet
        </span>
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Current password
        <input name="current" type="password" autoComplete="current-password" required />
      </label>
      <label>
        New password
        <input name="next" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Updating…" : "Change password"}
      </button>
    </form>
  );
}

export function UserForm({
  user,
  roles,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnScore: boolean;
  };
  roles: Array<{ id: string; name: string }>;
}) {
  const [state, action, pending] = useActionState(saveUser, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" required defaultValue={user?.name || ""} />
      </label>
      <label>
        Email
        <input name="email" type="email" required defaultValue={user?.email || ""} />
      </label>
      <div className="inline-fields">
        <label>
          Phone
          <input name="phone" defaultValue={user?.phone || ""} />
        </label>
        <label>
          Role
          <select name="roleId" defaultValue={user?.roleId || roles[0]?.id}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Address
        <input name="address" defaultValue={user?.address || ""} />
      </label>
      <label>
        {user ? "Replacement password (leave blank to keep)" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} />
      </label>
      <label>
        <span style={{ display: "flex", gap: "0.5rem" }}>
          <input type="checkbox" name="active" defaultChecked={user?.active ?? true} /> Active
        </span>
      </label>
      <label>
        <span style={{ display: "flex", gap: "0.5rem" }}>
          <input type="checkbox" name="notifyOnScore" defaultChecked={user?.notifyOnScore ?? true} /> Score notices
        </span>
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : user ? "Save account" : "Create account"}
      </button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    authorName: string;
    published: boolean;
  };
}) {
  const [state, action, pending] = useActionState(savePost, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" required defaultValue={post?.title || ""} />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug || ""} placeholder="Leave blank to build it from the title" />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" required defaultValue={post?.excerpt || ""} />
      </label>
      <label>
        Body
        <textarea name="content" required defaultValue={post?.content || ""} style={{ minHeight: "16rem" }} />
      </label>
      <label>
        Author
        <input name="authorName" defaultValue={post?.authorName || ""} />
      </label>
      <label>
        <span style={{ display: "flex", gap: "0.5rem" }}>
          <input type="checkbox" name="published" defaultChecked={post?.published ?? false} /> Published
        </span>
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
