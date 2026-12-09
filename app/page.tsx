import { redirect } from "next/navigation";

/** The app opens on sign-in, as Jimmy does when Supabase Auth is on. */
export default function Home() {
  redirect("/signin");
}
