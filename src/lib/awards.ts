/** Award categories shown on the homepage grid. `key` indexes home.awards.<key> messages. */
export type AwardCategory = {
  slug: string;
  key: string;
  /** Gold name graphic in public/home/ (from the Figma design). */
  nameImage: string;
};

export const AWARD_CATEGORIES: AwardCategory[] = [
  { slug: "top-talent", key: "topTalent", nameImage: "/home/award-top-talent.png" },
  { slug: "top-project", key: "topProject", nameImage: "/home/award-top-project.png" },
  { slug: "top-project-leader", key: "topProjectLeader", nameImage: "/home/award-top-project-leader.png" },
  { slug: "best-manager", key: "bestManager", nameImage: "/home/award-best-manager.png" },
  { slug: "signature-2025-creator", key: "signatureCreator", nameImage: "/home/award-signature-creator.png" },
  { slug: "mvp", key: "mvp", nameImage: "/home/award-mvp.png" },
];
