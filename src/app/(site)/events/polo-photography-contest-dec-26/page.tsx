import { PhotoContestPage } from "@/components/events/photo-contest-page";
import { photoContest } from "@/content/photo-contest";

export const metadata = {
  title: photoContest.title,
  description: `${photoContest.tagline} Shoot ${photoContest.shootDates} at HPRC, Hyderabad. Entry fee ₹${photoContest.fee}.`,
};

export default function Page() {
  return <PhotoContestPage contest={photoContest} />;
}
