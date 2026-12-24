import { useEffect, useState } from "react";
import type { MemoryPhotoItem, ReasonCardItem } from "../types/gift";

/* ==========================================================
   LOVE LETTER SECTION
   ========================================================== */
interface LoveLetterProps {
  herName: string;
  yourName: string;
  heading: string;
  body: string;
  closing: string;
}

export function LoveLetterSection({
  herName,
  yourName,
  heading,
  body,
  closing
}: LoveLetterProps) {
  const paragraphs = body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section id="love-letter" className="reveal">
      <div className="section-head">
        <div className="section-eyebrow">From My Heart</div>
        <h2 className="section-title">{heading}</h2>
        <div className="section-divider" />
      </div>

      <article className="letter-card">
        <div className="letter-salutation">Dearest {herName},</div>
        <div className="letter-body">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
        <div className="letter-signoff">
          <div className="letter-signoff-label">{closing}</div>
          <div className="letter-signature">{yourName}</div>
        </div>
      </article>
    </section>
  );
}

/* ==========================================================
   INTERACTIVE KEEPSAKE CARDS
   ========================================================== */
const ROMANS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

interface ReasonsSectionProps {
  reasons: ReasonCardItem[];
  onCardReveal: (x: number, y: number) => void;
}

export function ReasonsSection({ reasons, onCardReveal }: ReasonsSectionProps) {
  const [revealedSet, setRevealedSet] = useState<Record<number, boolean>>({});

  const handleToggle = (idx: number, e: React.MouseEvent<HTMLDivElement>) => {
    const next = !revealedSet[idx];
    setRevealedSet((prev) => ({ ...prev, [idx]: next }));
    if (next) {
      const rect = e.currentTarget.getBoundingClientRect();
      onCardReveal(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  };

  return (
    <section id="reasons-section" className="reveal">
      <div className="section-head">
        <div className="section-eyebrow">Tap Each Keepsake</div>
        <h2 className="section-title">Why I Fall For You All Over Again</h2>
        <div className="section-divider" />
      </div>
      <div className="reasons-grid">
        {reasons.map((item, idx) => {
          const isOpen = Boolean(revealedSet[idx]);
          return (
            <div
              key={idx}
              className={`reason-card ${isOpen ? "revealed" : ""}`}
              onClick={(e) => handleToggle(idx, e)}
            >
              <div>
                <div className="reason-num">{ROMANS[idx] ?? idx + 1}</div>
                <h3 className="reason-title">{item.title}</h3>
              </div>
              <div>
                {!isOpen ? (
                  <div className="reason-hint">✨ Tap to reveal</div>
                ) : (
                  <p className="reason-text">{item.text}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ==========================================================
   MEMORY GALLERY + LIGHTBOX
   ========================================================== */
interface GallerySectionProps {
  memories: MemoryPhotoItem[];
  onSelectPhoto: (mem: MemoryPhotoItem) => void;
}

export function GallerySection({ memories, onSelectPhoto }: GallerySectionProps) {
  return (
    <section id="memories-section" className="reveal">
      <div className="section-head">
        <div className="section-eyebrow">Our Story In Frames</div>
        <h2 className="section-title">You, Me &amp; Every Golden Moment</h2>
        <div className="section-divider" />
      </div>
      <div className="triptych-stage">
        <div className="triptych-connect-line" />
        <div className="gallery-grid triptych-grid">
          {memories.map((mem, idx) => {
            const isFeatured = Boolean(mem.featured) || (memories.length === 3 && idx === 1);
            return (
              <div
                key={idx}
                className={`polaroid-card triptych-card ${isFeatured ? "featured-together" : ""}`}
                onClick={() => mem.image && onSelectPhoto(mem)}
              >
                {isFeatured && <div className="together-badge">♥ Together • 2027</div>}
                <div className="polaroid-media triptych-media">
                  {mem.image ? (
                    <img
                      src={mem.image}
                      alt={mem.caption}
                      style={{ objectPosition: mem.focus || "center 25%" }}
                    />
                  ) : (
                    <div className="polaroid-art">
                      <span className="polaroid-art-icon">{mem.icon || "✨"}</span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-dim)" }}>
                        Keepsake Memory
                      </span>
                    </div>
                  )}
                </div>
                <div className="polaroid-meta">
                  <div className="polaroid-date">{mem.date}</div>
                  <div className="polaroid-caption">{mem.caption}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================
   WISH LANTERN FINALE
   ========================================================== */
interface WishLanternProps {
  onSendLantern: (wish: string) => void;
}

export function WishLanternSection({ onSendLantern }: WishLanternProps) {
  const [wishInput, setWishInput] = useState("");
  const [toast, setToast] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = wishInput.trim();
    onSendLantern(trimmed);
    setToast(
      trimmed
        ? `✨ "${trimmed}" — sent into the 2027 sky together.`
        : "✨ Your silent wish is floating into the 2027 sky."
    );
    setWishInput("");
  };

  return (
    <section id="wish-section" className="reveal">
      <div className="wish-box">
        <div className="section-eyebrow">2027 Sky Lantern</div>
        <h2 className="section-title">Make a New Year Wish Together</h2>
        <p>
          Write a little wish for us in 2027 (or leave it silent in your heart) and send a glowing lantern into the midnight sky.
        </p>
        <form className="wish-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="wish-input"
            value={wishInput}
            onChange={(e) => setWishInput(e.target.value)}
            placeholder="Write a wish for us in 2027..."
            maxLength={90}
          />
          <button type="submit" className="btn-primary">
            🏮 Release Lantern
          </button>
        </form>
        <div className="wish-toast">{toast}</div>
      </div>
    </section>
  );
}

/* ==========================================================
   LIGHTBOX MODAL
   ========================================================== */
interface LightboxProps {
  memory: MemoryPhotoItem | null;
  onClose: () => void;
}

export function LightboxModal({ memory, onClose }: LightboxProps) {
  useEffect(() => {
    if (!memory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [memory, onClose]);

  if (!memory) return null;
  return (
    <div id="lightbox" className="open" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="lightbox-inner">
        <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <img src={memory.image} alt={memory.caption} />
        <div className="polaroid-meta">
          <div className="polaroid-date">{memory.date}</div>
          <div className="polaroid-caption">{memory.caption}</div>
        </div>
      </div>
    </div>
  );
}
