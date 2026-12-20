import type { Metadata } from "next";
import { SongSignupOnly } from "@/components/SongSignupOnly";
import { ALL_DATA_SHOW } from "@/lib/constants";

// private link for one company's show: keep it out of search results
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AllDataPage() {
  return <SongSignupOnly show={ALL_DATA_SHOW} />;
}
