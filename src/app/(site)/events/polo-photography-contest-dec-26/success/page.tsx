import { PhotoContestSuccess } from "@/components/events/photo-contest-success";
import { photoContest } from "@/content/photo-contest";

export const metadata = { title: `Entry status · ${photoContest.title}`, robots: { index: false } };

export default function Page() {
  return <PhotoContestSuccess contest={photoContest} />;
}
