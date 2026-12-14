import type { Metadata } from "next";
import MeetingsSection from "@/components/sections/MeetingsSection";
import QuickAssistBar from "@/components/layout/QuickAssistBar";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Full photo gallery of community seminars, Beldex briefings, Bitcoin talks, and 1:1 mentorship sessions by Umasankar S.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <MeetingsSection mode="full" />
      <QuickAssistBar />
    </>
  );
}
