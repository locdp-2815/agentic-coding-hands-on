import { BoardSectionHeader } from "./board-section-header";
import { KudoPost } from "./kudo-post";
import { KudosStatsPanel } from "./kudos-stats-panel";

// Mock data sourced directly from Figma design
const KUDO_POSTS = [
  {
    sender: {
      name: "Huỳnh Dương Xuân Nhật",
      department: "CEVC10",
      rank: "new-hero" as const,
      avatarSrc: "/kudos/avatar-sender.png",
    },
    receiver: {
      name: "Huỳnh Dương Xuân",
      department: "CEVC10",
      rank: "legend-hero" as const,
      avatarSrc: "/kudos/avatar-receiver.png",
    },
    timestamp: "10:00 - 10/30/2025",
    category: "IDOL GIỚI TRẺ",
    message:
      "Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất nhiều cho team, để luôn nhắc mình luôn phải nỗ lực hơn nữa trong công việc. <3 và cuộc sống...",
    hashtags:
      "#Dedicated #Inspring #Dedicated #Inspring #Dedicated  #Inspring...",
    hearts: "1.000",
  },
  {
    sender: {
      name: "Huỳnh Dương Xuân Nhật",
      department: "CEVC10",
      rank: "rising-hero" as const,
      avatarSrc: "/kudos/avatar-sender.png",
    },
    receiver: {
      name: "Huỳnh Dương Xuân",
      department: "CEVC10",
      rank: "legend-hero" as const,
      avatarSrc: "/kudos/avatar-receiver.png",
    },
    timestamp: "10:00 - 10/30/2025",
    category: "IDOL GIỚI TRẺ",
    message:
      "Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất nhiều cho team, để luôn nhắc mình luôn phải nỗ lực hơn nữa trong công việc. <3 và cuộc sống...",
    hashtags:
      "#Dedicated #Inspring #Dedicated #Inspring #Dedicated  #Inspring...",
    hearts: "1.000",
  },
  {
    sender: {
      name: "Huỳnh Dương Xuân Nhật",
      department: "CEVC10",
      rank: "super-hero" as const,
      avatarSrc: "/kudos/avatar-sender.png",
    },
    receiver: {
      name: "Huỳnh Dương Xuân",
      department: "CEVC10",
      rank: "legend-hero" as const,
      avatarSrc: "/kudos/avatar-receiver.png",
    },
    timestamp: "10:00 - 10/30/2025",
    category: "IDOL GIỚI TRẺ",
    message:
      "Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất nhiều cho team, để luôn nhắc mình luôn phải nỗ lực hơn nữa trong công việc. <3 và cuộc sống...",
    hashtags:
      "#Dedicated #Inspring #Dedicated #Inspring #Dedicated  #Inspring...",
    hearts: "1.000",
  },
  {
    sender: {
      name: "Huỳnh Dương Xuân Nhật",
      department: "CEVC10",
      rank: "super-hero" as const,
      avatarSrc: "/kudos/avatar-sender.png",
    },
    receiver: {
      name: "Huỳnh Dương Xuân",
      department: "CEVC10",
      rank: "legend-hero" as const,
      avatarSrc: "/kudos/avatar-receiver.png",
    },
    timestamp: "10:00 - 10/30/2025",
    category: "IDOL GIỚI TRẺ",
    message:
      "Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất nhiều cho team, để luôn nhắc mình luôn phải nỗ lực hơn nữa trong công việc. <3 và cuộc sống...",
    hashtags:
      "#Dedicated #Inspring #Dedicated #Inspring #Dedicated  #Inspring...",
    hearts: "1.000",
  },
] as const;

export function AllKudos() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-[144px]">
      <div className="flex flex-col gap-[40px]">
        {/* Section header */}
        <BoardSectionHeader title="ALL KUDOS" />

        {/* Main content row: post list + sidebar */}
        <div className="flex items-start justify-between">
          {/* Left: vertical list of kudo post cards */}
          <div className="flex flex-col gap-[24px]">
            {KUDO_POSTS.map((post, i) => (
              <KudoPost key={i} {...post} />
            ))}
          </div>

          {/* Right: stats sidebar — top-aligned, ~50px gap from list */}
          <KudosStatsPanel />
        </div>
      </div>
    </section>
  );
}
