"use client";

import { useState } from "react";
import { SongSignupPopup } from "@/components/SongSignupPopup";
import type { SongSignupShow } from "@/lib/constants";

/**
 * A show's private link: the song list opens straight away, with no site behind it.
 * Closing the list leaves the show's banner on screen; tapping it opens the list again.
 */
export function SongSignupOnly({ show }: { show: SongSignupShow }) {
  const [open, setOpen] = useState(true);

  return (
    <main
      className="flex min-h-dvh items-center justify-center p-6"
      style={{ background: "#1e1c1c" }}
    >
      {show.banner && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="פתיחת רשימת השירים"
          className="block w-full max-w-[420px] cursor-pointer overflow-hidden rounded-xl border-2 border-[#f3c95c] p-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- small pre-sized JPEG, skips the image optimizer */}
          <img
            src={show.banner.src}
            alt=""
            width={show.banner.width}
            height={show.banner.height}
            className="block h-auto w-full"
          />
        </button>
      )}
      <SongSignupPopup show={show} open={open} onClose={() => setOpen(false)} brandLink />
    </main>
  );
}
