import { redirect } from "next/navigation";

/** Root path sends visitors straight to the decoy login page. */
export default function Home() {
  redirect("/login");
}
