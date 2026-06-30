/**
 * Award System detail content for `/awards-information` (Figma node 313:8436).
 * Source language is Vietnamese, verbatim from the design. The orb alternates
 * sides by index (even → left, odd → right). Award name graphics live in
 * public/home/ (see AWARD_CATEGORIES in awards.ts).
 */
export type PrizeValue = { amount: string; note?: string };

export type AwardDetail = {
  slug: string;
  title: string;
  menuLabel: string;
  nameImage: string;
  /** Intrinsic height of nameImage at width 480 (preserves aspect ratio). */
  nameH: number;
  description: string[];
  count: string;
  countUnit: string;
  values: PrizeValue[];
};

export const AWARD_DETAILS: AwardDetail[] = [
  {
    slug: "top-talent",
    nameH: 80,
    title: "Top Talent",
    menuLabel: "Top Talent",
    nameImage: "/home/award-top-talent.png",
    description: [
      "Giải thưởng Top Talent vinh danh những cá nhân xuất sắc toàn diện – những người không ngừng khẳng định năng lực chuyên môn vững vàng, hiệu suất công việc vượt trội, luôn mang lại giá trị vượt kỳ vọng, được đánh giá cao bởi khách hàng và đồng đội. Với tinh thần sẵn sàng nhận mọi nhiệm vụ tổ chức giao phó, họ luôn là nguồn cảm hứng, thúc đẩy động lực và tạo ảnh hưởng tích cực đến cả tập thể.",
    ],
    count: "10",
    countUnit: "Cá nhân",
    values: [{ amount: "7.000.000 VNĐ", note: "cho mỗi giải thưởng" }],
  },
  {
    slug: "top-project",
    nameH: 72,
    title: "Top Project",
    menuLabel: "Top Project",
    nameImage: "/home/award-top-project.png",
    description: [
      "Giải thưởng Top Project vinh danh các tập thể dự án xuất sắc với kết quả kinh doanh vượt kỳ vọng, hiệu quả vận hành tối ưu và tinh thần làm việc tận tâm. Đây là các dự án có độ phức tạp kỹ thuật cao, hiệu quả tối ưu hóa nguồn lực và chi phí tốt, đề xuất các ý tưởng có giá trị cho khách hàng, đem lại lợi nhuận vượt trội và nhận được phản hồi tích cực từ khách hàng. Các thành viên tuân thủ nghiêm ngặt các tiêu chuẩn phát triển nội bộ trong phát triển dự án, tạo nên một hình mẫu về sự xuất sắc và chuyên nghiệp.",
    ],
    count: "02",
    countUnit: "Tập thể",
    values: [{ amount: "15.000.000 VNĐ", note: "cho mỗi giải thưởng" }],
  },
  {
    slug: "top-project-leader",
    nameH: 132,
    title: "Top Project Leader",
    menuLabel: "Top Project\nLeader",
    nameImage: "/home/award-top-project-leader.png",
    description: [
      "Giải thưởng Top Project Leader vinh danh những nhà quản lý dự án xuất sắc – những người hội tụ năng lực quản lý vững vàng, khả năng truyền cảm hứng mạnh mẽ, và tư duy “Aim High – Be Agile” trong mọi bài toán và bối cảnh. Dưới sự dẫn dắt của họ, các thành viên không chỉ cùng nhau vượt qua thử thách và đạt được mục tiêu đề ra, mà còn giữ vững ngọn lửa nhiệt huyết, tinh thần Wasshoi, và trưởng thành để trở thành phiên bản tinh hoa – hạnh phúc hơn của chính mình.",
    ],
    count: "03",
    countUnit: "Cá nhân",
    values: [{ amount: "7.000.000 VNĐ", note: "cho mỗi giải thưởng" }],
  },
  {
    slug: "best-manager",
    nameH: 63,
    title: "Best Manager",
    menuLabel: "Best Manager",
    nameImage: "/home/award-best-manager.png",
    description: [
      "Giải thưởng Best Manager vinh danh những nhà lãnh đạo tiêu biểu – người đã dẫn dắt đội ngũ của mình tạo ra kết quả vượt kỳ vọng, tác động nổi bật đến hiệu quả kinh doanh và sự phát triển bền vững của tổ chức. Dưới sự lãnh đạo của họ, đội ngũ luôn chinh phục và làm chủ mọi mục tiêu bằng năng lực đa nhiệm, khả năng phối hợp hiệu quả, và tư duy ứng dụng công nghệ linh hoạt trong kỷ nguyên số. Họ truyền cảm hứng để tập thể trở nên tự tin tràn đầy năng lượng, sẵn sàng đón nhận, thậm chí dẫn dắt tạo ra những thay đổi có tính cách mạng.",
    ],
    count: "01",
    countUnit: "Cá nhân",
    values: [{ amount: "10.000.000 VNĐ" }],
  },
  {
    slug: "signature-2025-creator",
    nameH: 111,
    title: "Signature 2025 - Creator",
    menuLabel: "Signature 2025\nCreator",
    nameImage: "/home/award-signature-creator.png",
    description: [
      "Giải thưởng Signature vinh danh cá nhân hoặc tập thể thể hiện tinh thần đặc trưng mà Sun* hướng tới trong từng thời kỳ.",
      "Trong năm 2025, giải thưởng Signature vinh danh Creator - cá nhân/tập thể mang tư duy chủ động và nhạy bén, luôn nhìn thấy cơ hội trong thách thức và tiên phong trong hành động. Họ là những người nhạy bén với vấn đề, nhanh chóng nhận diện và đưa ra những giải pháp thực tiễn, mang lại giá trị rõ rệt cho dự án, khách hàng hoặc tổ chức. Với tư duy kiến tạo và tinh thần “Creator” đặc trưng của Sun*, họ không chỉ phản ứng tích cực trước sự thay đổi mà còn chủ động tạo ra cải tiến, góp phần định hình chuẩn mực mới cho cách mà người Sun* tạo giá trị.",
    ],
    count: "01",
    countUnit: "Cá nhân hoặc tập thể",
    values: [
      { amount: "5.000.000 VNĐ", note: "cho giải cá nhân" },
      { amount: "8.000.000 VNĐ", note: "cho giải tập thể" },
    ],
  },
  {
    slug: "mvp",
    nameH: 214,
    title: "MVP (Most Valuable Person)",
    menuLabel: "MVP",
    nameImage: "/home/award-mvp.png",
    description: [
      "Giải thưởng MVP vinh danh cá nhân xuất sắc nhất năm – gương mặt tiêu biểu đại diện cho toàn bộ tập thể Sun*.",
      "Họ là người đã thể hiện năng lực vượt trội, tinh thần cống hiến bền bỉ, và tầm ảnh hưởng sâu rộng, để lại dấu ấn mạnh mẽ trong hành trình của Sun* suốt năm qua.",
      "Không chỉ nổi bật bởi hiệu suất và kết quả công việc, họ còn là nguồn cảm hứng lan tỏa – thông qua suy nghĩ, hành động và ảnh hưởng tích cực của mình đối với tập thể.",
      "MVP là người hội tụ đầy đủ phẩm chất của người Sun* ưu tú, đồng thời mang trên mình trọng trách lớn lao: trở thành hình mẫu đại diện cho con người và tinh thần Sun*, góp phần dẫn dắt tập thể vươn tới những đỉnh cao mới.",
    ],
    count: "01",
    countUnit: "Cá nhân",
    values: [{ amount: "15.000.000 VNĐ" }],
  },
];
