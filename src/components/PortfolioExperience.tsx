"use client";

import { useState } from "react";
import { SessionMode, SessionTopic } from "@/data/site";
import HeroMotion from "@/components/sections/HeroMotion";
import AboutSection from "@/components/sections/AboutSection";
import TopicsSection from "@/components/sections/TopicsSection";
import StoryScroll from "@/components/sections/StoryScroll";
import MeetingsSection from "@/components/sections/MeetingsSection";
import ReachSection from "@/components/sections/ReachSection";
import ProofSection from "@/components/sections/ProofSection";
import SessionsSection from "@/components/sections/SessionsSection";
import BookingSection from "@/components/sections/BookingSection";
import QuickAssistBar from "@/components/layout/QuickAssistBar";

export default function PortfolioExperience() {
  const [selectedMode, setSelectedMode] = useState<SessionMode>("online");
  const [selectedTopic, setSelectedTopic] =
    useState<SessionTopic>("Bitcoin Fundamentals");
  const [selectedLocation, setSelectedLocation] = useState<string>("");

  const handleSelectLocationBooking = (
    mode: SessionMode,
    locationName?: string,
  ) => {
    setSelectedMode(mode);
    if (locationName) setSelectedLocation(locationName);
  };

  return (
    <>
      <HeroMotion />
      <AboutSection />
      <TopicsSection onSelectTopic={setSelectedTopic} />
      <StoryScroll />
      <MeetingsSection />
      <ReachSection onSelectLocationBooking={handleSelectLocationBooking} />
      <ProofSection />
      <SessionsSection onSelectMode={setSelectedMode} />
      <BookingSection
        selectedMode={selectedMode}
        onModeChange={setSelectedMode}
        selectedTopic={selectedTopic}
        onTopicChange={setSelectedTopic}
        preselectedLocation={selectedLocation}
      />
      <QuickAssistBar />
    </>
  );
}
