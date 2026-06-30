/**
 * SpotlightBoard — "SPOTLIGHT BOARD" section of the Kudos live board page.
 * Matches the Figma design pixel-faithfully (desktop 1440px).
 */
import Image from "next/image";
import { BoardSectionHeader } from "@/src/components/kudos/board-section-header";
import { SearchIcon } from "@/src/components/home/icons";

// ---------------------------------------------------------------------------
// Data: name constellation (~80 labels scattered across the board)
// ---------------------------------------------------------------------------
type NameNode = {
  name: string;
  leftPct: number;
  topPct: number;
  size: number;
  color?: string;
};

const NAME_NODES: NameNode[] = [
  // Row 1 — top strip (topPct 4–11)
  { name: "Đỗ hoàng Hiệp",      leftPct: 22,  topPct: 5,  size: 7 },
  { name: "Đỗ hoàng Hiệp",      leftPct: 36,  topPct: 4,  size: 7 },
  { name: "Dương thúy An",       leftPct: 50,  topPct: 5,  size: 7 },
  { name: "Mai phương Thúy",     leftPct: 63,  topPct: 4,  size: 7 },
  { name: "Đỗ hoàng Hiệp",      leftPct: 76,  topPct: 5,  size: 7 },
  { name: "Dương thúy An",       leftPct: 88,  topPct: 4,  size: 7 },
  { name: "Lê Kiều Trang",       leftPct: 96,  topPct: 6,  size: 7 },

  // Row 2 (topPct 12–18)
  { name: "Mai phương Thúy",     leftPct: 12,  topPct: 14, size: 7 },
  { name: "Dương thúy An",       leftPct: 27,  topPct: 13, size: 7 },
  { name: "Mai phương Thúy",     leftPct: 40,  topPct: 14, size: 7 },
  { name: "Lê Kiều Trang",       leftPct: 52,  topPct: 13, size: 7 },
  { name: "Mai phương Thúy",     leftPct: 65,  topPct: 14, size: 7 },
  { name: "Nguyễn Bá Chức",      leftPct: 77,  topPct: 12, size: 8 },
  { name: "Nguyễn Văn Quy",      leftPct: 88,  topPct: 14, size: 7 },
  { name: "Lê Kiều Trang",       leftPct: 97,  topPct: 15, size: 7 },

  // Row 3 — large names (topPct 19–27)
  { name: "Nguyễn Văn Quy",      leftPct: 7,   topPct: 22, size: 11 },
  { name: "Nguyễn Bá Chức",      leftPct: 17,  topPct: 25, size: 9 },
  { name: "Lê Kiều Trang",       leftPct: 34,  topPct: 21, size: 7 },
  { name: "Nguyễn Văn Quy",      leftPct: 45,  topPct: 20, size: 8 },
  // Red emphatic label
  { name: "Nguyễn Hoàng Linh",   leftPct: 54,  topPct: 26, size: 11, color: "#f17676" },
  { name: "Dương thúy An",        leftPct: 68,  topPct: 22, size: 7 },
  { name: "Nguyễn Hoàng Linh",   leftPct: 79,  topPct: 21, size: 9 },
  { name: "Nguyễn Bá Chức",      leftPct: 88,  topPct: 23, size: 7 },
  // Second red emphatic label (far right)
  { name: "Nguyễn Hoàng Linh",   leftPct: 96,  topPct: 20, size: 11, color: "#f17676" },

  // Row 4 (topPct 28–36)
  { name: "Đỗ hoàng Hiệp",       leftPct: 14,  topPct: 31, size: 7 },
  { name: "Nguyễn Hoàng Linh",   leftPct: 27,  topPct: 29, size: 7 },
  { name: "Đỗ hoàng Hiệp",       leftPct: 39,  topPct: 30, size: 7 },
  { name: "Dương thúy An",        leftPct: 50,  topPct: 31, size: 7 },
  { name: "Nguyễn Hoàng Linh",   leftPct: 61,  topPct: 29, size: 8 },
  { name: "Mai phương Thúy",      leftPct: 72,  topPct: 30, size: 7 },
  { name: "Lê Kiều Trang",        leftPct: 81,  topPct: 32, size: 7 },
  { name: "Nguyễn Hoàng Linh",   leftPct: 90,  topPct: 30, size: 7 },

  // Row 5 (topPct 36–44)
  { name: "Mai phương Thúy",      leftPct: 4,   topPct: 39, size: 8 },
  { name: "Dương thúy An",        leftPct: 18,  topPct: 38, size: 7 },
  { name: "Mai phương Thúy",      leftPct: 31,  topPct: 40, size: 7 },
  { name: "Lê Kiều Trang",        leftPct: 42,  topPct: 38, size: 7 },
  { name: "Đỗ hoàng Hiệp",        leftPct: 52,  topPct: 40, size: 7 },
  { name: "Nguyễn Văn Quy",       leftPct: 62,  topPct: 37, size: 7 },
  { name: "Nguyễn Bá Chức",       leftPct: 72,  topPct: 39, size: 8 },
  { name: "Đỗ hoàng Hiệp",        leftPct: 82,  topPct: 38, size: 7 },
  { name: "Dương thúy An",         leftPct: 92,  topPct: 40, size: 7 },

  // Row 6 (topPct 45–53)
  { name: "Nguyễn Văn Quy",       leftPct: 9,   topPct: 47, size: 8 },
  { name: "Lê Kiều Trang",        leftPct: 21,  topPct: 46, size: 7 },
  { name: "Nguyễn Bá Chức",       leftPct: 33,  topPct: 48, size: 8 },
  { name: "Nguyễn Hoàng Linh",    leftPct: 44,  topPct: 47, size: 8 },
  { name: "Dương thúy An",         leftPct: 55,  topPct: 49, size: 7 },
  { name: "Lê Kiều Trang",        leftPct: 65,  topPct: 46, size: 7 },
  { name: "Nguyễn Bá Chức",       leftPct: 75,  topPct: 48, size: 7 },
  { name: "Nguyễn Hoàng Linh",    leftPct: 86,  topPct: 47, size: 7 },
  { name: "Lê Kiều Trang",        leftPct: 95,  topPct: 49, size: 7 },

  // Row 7 (topPct 54–62) — wide spacing; avoids bottom-left feed area (leftPct < 32)
  { name: "Lê Kiều Trang",        leftPct: 32,  topPct: 56, size: 8 },
  { name: "Nguyễn Bá Chức",       leftPct: 43,  topPct: 55, size: 8 },
  { name: "Nguyễn Hoàng Linh",    leftPct: 54,  topPct: 57, size: 8 },
  { name: "Đỗ hoàng Hiệp",        leftPct: 63,  topPct: 54, size: 7 },
  { name: "Dương thúy An",         leftPct: 72,  topPct: 56, size: 7 },
  { name: "Mai phương Thúy",       leftPct: 81,  topPct: 55, size: 7 },
  { name: "Nguyễn Văn Quy",       leftPct: 90,  topPct: 57, size: 8 },

  // Row 8 (topPct 63–71) — avoid feed area
  { name: "Nguyễn Bá Chức",       leftPct: 35,  topPct: 66, size: 9 },
  { name: "Dương thúy An",         leftPct: 47,  topPct: 64, size: 7 },
  { name: "Mai phương Thúy",       leftPct: 57,  topPct: 66, size: 7 },
  { name: "Nguyễn Văn Quy",       leftPct: 66,  topPct: 63, size: 10 },
  { name: "Lê Kiều Trang",        leftPct: 76,  topPct: 65, size: 7 },
  { name: "Nguyễn Bá Chức",       leftPct: 85,  topPct: 67, size: 7 },
  { name: "Nguyễn Hoàng Linh",    leftPct: 94,  topPct: 64, size: 8 },

  // Row 9 (topPct 72–80) — avoid feed area (leftPct < 42)
  { name: "Đỗ hoàng Hiệp",        leftPct: 42,  topPct: 74, size: 7 },
  { name: "Nguyễn Hoàng Linh",    leftPct: 52,  topPct: 73, size: 7 },
  { name: "Dương thúy An",         leftPct: 61,  topPct: 75, size: 7 },
  { name: "Mai phương Thúy",       leftPct: 71,  topPct: 72, size: 7 },
  { name: "Lê Kiều Trang",        leftPct: 80,  topPct: 74, size: 7 },
  { name: "Nguyễn Hoàng Linh",    leftPct: 89,  topPct: 73, size: 10 },

  // Row 10 — bottom strip (topPct 82–92) — avoid feed area
  { name: "Đỗ hoàng Hiệp",        leftPct: 43,  topPct: 83, size: 7 },
  { name: "Dương thúy An",         leftPct: 53,  topPct: 85, size: 7 },
  { name: "Mai phương Thúy",       leftPct: 62,  topPct: 82, size: 7 },
  { name: "Nguyễn Văn Quy",       leftPct: 72,  topPct: 84, size: 7 },
  { name: "Lê Kiều Trang",        leftPct: 81,  topPct: 83, size: 7 },
  { name: "Nguyễn Bá Chức",       leftPct: 90,  topPct: 85, size: 7 },
  { name: "Đỗ hoàng Hiệp",        leftPct: 97,  topPct: 82, size: 7 },
];

// ---------------------------------------------------------------------------
// Activity feed (6 lines, oldest faintest)
// ---------------------------------------------------------------------------
const FEED_OPACITIES = [0.1, 0.3, 0.5, 0.7, 1, 1];
const FEED_LINES = Array.from({ length: 6 }, (_, i) => ({
  time: "08:30PM",
  name: " Nguyễn Bá Chức ",
  suffix: "đã nhận được một Kudos mới",
  opacity: FEED_OPACITIES[i],
}));

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export function SpotlightBoard() {
  return (
    <section className="flex flex-col gap-12">
      {/* Header */}
      <div className="mx-auto w-full max-w-[1440px] px-[144px]">
        <BoardSectionHeader title="SPOTLIGHT BOARD" />
      </div>

      {/* Board canvas */}
      <div className="mx-auto aspect-[1157/548] w-full max-w-[1157px] overflow-hidden rounded-[47px] border border-[var(--gold-border)] relative">
        {/* Layer 1 — background art */}
        <Image
          src="/kudos/spotlight-bg.png"
          alt=""
          fill
          className="object-cover"
          priority
        />

        {/* Layer 2 — dark scrim */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Layer 3 — screen-blend overlay */}
        <Image
          src="/kudos/spotlight-overlay.png"
          alt=""
          fill
          className="object-cover mix-blend-screen opacity-30"
        />

        {/* ----------------------------------------------------------------
            Foreground content (all absolutely positioned)
        ---------------------------------------------------------------- */}

        {/* "388 KUDOS" title — top center */}
        <p
          className="absolute left-1/2 -translate-x-1/2 text-[36px] font-bold leading-none text-white"
          style={{ top: 13 }}
        >
          388 KUDOS
        </p>

        {/* Search pill — top left */}
        <div
          className="absolute flex items-center gap-[6px] rounded-full border border-[var(--gold-border)] bg-brand/10 px-3 py-[6px]"
          style={{ left: 24, top: 25 }}
        >
          <SearchIcon className="h-[14px] w-[14px] text-brand" />
          <span className="text-[8px] font-medium leading-none text-brand">
            Tìm kiếm
          </span>
        </div>

        {/* Name constellation */}
        {NAME_NODES.map((node, i) => (
          <p
            key={i}
            className="-translate-x-1/2 absolute text-center font-bold leading-tight"
            style={{
              left: `${node.leftPct}%`,
              top: `${node.topPct}%`,
              fontSize: node.size,
              color: node.color ?? "#ffffff",
            }}
          >
            {node.name}
          </p>
        ))}

        {/* Activity feed — bottom left */}
        <div
          className="absolute flex flex-col"
          style={{ left: 48, top: 409 }}
        >
          {FEED_LINES.map((line, i) => (
            <div
              key={i}
              className="flex items-baseline gap-0 leading-none"
              style={{ opacity: line.opacity, marginBottom: i < 5 ? 3 : 0 }}
            >
              <span
                className="font-bold"
                style={{ fontSize: 14, color: "#999999" }}
              >
                {line.time}
              </span>
              <span className="font-bold text-white" style={{ fontSize: 16 }}>
                {line.name}
              </span>
              <span className="font-bold text-white" style={{ fontSize: 14 }}>
                {line.suffix}
              </span>
            </div>
          ))}
        </div>

        {/* Pan/zoom icon — bottom right */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/kudos/spotlight-panzoom.svg"
          alt=""
          className="absolute"
          style={{ left: 1088, top: 470, width: 30, height: 30 }}
        />
      </div>
    </section>
  );
}
