"use client";

import { LearnShowcase } from "@/app/components/shared/learn/LearnShowcase";
import { SAMPLE_VIDEOS } from "../data/videosData";
import { VideoCard } from "./VideoCard";

export function VideoShowcase() {
  return (
    <LearnShowcase
      namespace="learn.videos"
      items={SAMPLE_VIDEOS}
      renderItem={(video) => <VideoCard video={video} />}
      gridClassName="sm:grid-cols-2 lg:grid-cols-3"
    />
  );
}
