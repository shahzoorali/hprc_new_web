import { PhotoContestSubmit } from "@/components/events/photo-contest-submit";
import { photoContest } from "@/content/photo-contest";

export const metadata = { title: `Submit photographs · ${photoContest.title}` };

export default function Page() {
  return <PhotoContestSubmit contest={photoContest} />;
}
