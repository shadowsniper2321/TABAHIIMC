// Build fix: ensure Vercel deploys the corrected main branch.
"use client";

import { useEffect, useState } from "react";
import {
  IconArrowUpRight,
  IconBrandDiscord,
  IconCheck,
  IconChevronDown,
  IconCopy,
  IconMenu2,
  IconShieldCheck,
  IconShoppingBag,
  IconSwords,
  IconX,
  IconBolt,
  IconUsers,
  IconPalette,
} from "@tabler/icons-react";

const SERVER_IP = "tabahiimc.rybernt.fun";
const SERVER_PORT = "35577";
const FULL_ADDRESS = SERVER_IP + ":" + SERVER_PORT;
const DISCORD_URL = "https://discord.gg/YGx6kaxDgz";

const colorThemes = [
  { name: "Teal", accent: "#19e6bd", deep: "#00b995", rgb: "25,230,189", bg: "#07110f", panel: "#0d1c19", panel2: "#122722", panel3: "#18352d", text: "#f2fffb", muted: "#9bb8ae", line: "rgba(104,230,199,.19)" },
  { name: "Purple", accent: "#c2a0ff", deep: "#895be8", rgb: "194,160,255", bg: "#0d0916", panel: "#191226", panel2: "#241a35", panel3: "#302247", text: "#faf5ff", muted: "#b6a6c9", line: "rgba(194,160,255,.22)" },
  { name: "Blue", accent: "#73c3ff", deep: "#328fe0", rgb: "115,195,255", bg: "#07111d", panel: "#0e1d2e", panel2: "#142a40", panel3: "#1b3854", text: "#f2f9ff", muted: "#9eb6ca", line: "rgba(115,195,255,.22)" },
  { name: "Rose", accent: "#ff8dbb", deep: "#e34f8e", rgb: "255,141,187", bg: "#160a12", panel: "#24121d", panel2: "#321a29", panel3: "#432337", text: "#fff4f8", muted: "#c5a1b1", line: "rgba(255,141,187,.22)" },
  { name: "Red", accent: "#ff4b5c", deep: "#c91835", rgb: "255,75,92", bg: "#16080b", panel: "#251015", panel2: "#35151e", panel3: "#481b27", text: "#fff4f5", muted: "#c7a1a6", line: "rgba(255,75,92,.24)" },
  { name: "Amber", accent: "#ffd078", deep: "#df9632", rgb: "255,208,120", bg: "#171006", panel: "#25190b", panel2: "#35240f", panel3: "#483116", text: "#fff9ed", muted: "#c5b08e", line: "rgba(255,208,120,.22)" },
];

const ranks = [
  { name: "VIP", originalPrice: "₹99", price: "₹74", tone: "mint", perks: "A great start to your journey" },
  { name: "VIP+", originalPrice: "₹149", price: "₹112", tone: "mint", perks: "More perks, more possibilities" },
  { name: "MVP", originalPrice: "₹199", price: "₹149", tone: "blue", perks: "Stand out in the community" },
  { name: "MVP+", originalPrice: "₹299", price: "₹224", tone: "blue", perks: "A bigger step forward" },
  { name: "MVP++", originalPrice: "₹399", price: "₹299", tone: "violet", perks: "Extra style and recognition" },
  { name: "LEGEND", originalPrice: "₹599", price: "₹449", tone: "gold", perks: "Make your presence legendary" },
  { name: "GOD", originalPrice: "₹799", price: "₹599", tone: "gold", perks: "For players who want more" },
  { name: "CUSTOM", originalPrice: "₹999", price: "₹749", tone: "custom", perks: "Ask our team about a custom rank" },
];

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [server, setServer] = useState<{ online: boolean; players: string } | null>(null);
  const [themeName, setThemeName] = useState("Teal");
  const [themeOpen, setThemeOpen] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("tabahimc-theme");
      if (savedTheme && colorThemes.some((theme) => theme.name === savedTheme)) {
        setThemeName(savedTheme);
      }
    } catch {
      // Theme selection still works for this visit if storage is unavailable.
    }
  }, []);

  useEffect(() => {
    const selected = colorThemes.find((theme) => theme.name === themeName) ?? colorThemes[0];
    const root = document.documentElement;
    root.style.setProperty("--teal", selected.accent);
    root.style.setProperty("--teal2", selected.deep);
    root.style.setProperty("--teal-rgb", selected.rgb);
    root.style.setProperty("--bg", selected.bg);
    root.style.setProperty("--panel", selected.panel);
    root.style.setProperty("--panel2", selected.panel2);
    root.style.setProperty("--panel3", selected.panel3);
    root.style.setProperty("--text", selected.text);
    root.style.setProperty("--muted", selected.muted);
    root.style.setProperty("--line", selected.line);
    try {
      window.localStorage.setItem("tabahimc-theme", selected.name);
    } catch {
      // Keep the selected colors active even if storage is unavailable.
    }
  }, [themeName]);


  useEffect(() => {
    let active = true;
    const loadStatus = async () => {
      try {
        const response = await fetch(`https://api.mcstatus.io/v2/status/java/${FULL_ADDRESS}`, { cache: "no-store" });
        if (!response.ok) throw new Error("Status unavailable");
        const data = await response.json();
        if (active) {
          setServer({
            online: Boolean(data.online),
            players: data.players ? `${data.players.online ?? 0}/${data.players.max ?? 0}` : "—",
          });
        }
      } catch {
        if (active) setServer({ online: false, players: "Unavailable" });
      }
    };
    loadStatus();
    const timer = window.setInterval(loadStatus, 60000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "features", "community", "leaderboard", "staff", "news", "vote", "rules", "store"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navClass = (id: string) => activeSection === id ? "nav-bubble active" : "nav-bubble";

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(FULL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>CHRISTMAS SALE — GET 25% OFF ON ALL RANKS!</span>
        <a href={DISCORD_URL} target="_blank" rel="noreferrer">Join our Discord <IconArrowUpRight size={14} /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="TABAHIMC home">
          <span className="brand-mark">T<span>.</span></span>
          <span className="brand-name">TABAHI<span>MC</span><small>NETWORK</small></span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <IconX /> : <IconMenu2 />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a className={navClass("home")} aria-current={activeSection === "home" ? "page" : undefined} href="#home" onClick={closeMenu}>Home</a>
          <a className={navClass("features")} aria-current={activeSection === "features" ? "page" : undefined} href="#features" onClick={closeMenu}>About</a>
          <a className={navClass("community")} aria-current={activeSection === "community" ? "page" : undefined} href="#community" onClick={closeMenu}>Community</a>
          <a className={navClass("leaderboard")} aria-current={activeSection === "leaderboard" ? "page" : undefined} href="#leaderboard" onClick={closeMenu}>Leaderboard</a>
          <a className={navClass("staff")} aria-current={activeSection === "staff" ? "page" : undefined} href="#staff" onClick={closeMenu}>Staff</a>
          <a className={navClass("news")} aria-current={activeSection === "news" ? "page" : undefined} href="#news" onClick={closeMenu}>News</a>
          <a className={navClass("vote")} aria-current={activeSection === "vote" ? "page" : undefined} href="#vote" onClick={closeMenu}>Vote</a>
          <a className={navClass("rules")} aria-current={activeSection === "rules" ? "page" : undefined} href="#rules" onClick={closeMenu}>Rules & FAQ</a>
          <a className={navClass("store")} aria-current={activeSection === "store" ? "page" : undefined} href="#store" onClick={closeMenu}>Store</a>
          <a className="nav-discord" href={DISCORD_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>
            <IconBrandDiscord size={17} /> Discord <IconArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> MINECRAFT MULTIPLAYER NETWORK</div>
          <h1>WELCOME TO<br /><span>TABAHIMC</span><i>.</i></h1>
          <p className="hero-copy">Your world. Your allies. Your legacy.<br className="desktop-break" /> Join the network and make every moment count.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#join">PLAY NOW <IconArrowUpRight size={18} /></a>
            <a className="btn btn-ghost" href={DISCORD_URL} target="_blank" rel="noreferrer"><IconBrandDiscord size={19} /> JOIN DISCORD</a>
          </div>
          <div className="hero-meta">
            <span><IconShieldCheck size={16} /> JAVA + BEDROCK</span>
            <span><IconBolt size={16} /> COMMUNITY DRIVEN</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-ring art-ring-one" />
          <div className="art-ring art-ring-two" />
          <div className="pixel-cube cube-large"><span /><span /><span /></div>
          <div className="pixel-cube cube-small"><span /><span /><span /></div>
          <div className="art-cross cross-one">✦</div>
          <div className="art-cross cross-two">✧</div>
          <div className="art-label"><span className="live-dot" /> BUILT FOR THE BRAVE</div>
        </div>
        <a className="scroll-hint" href="#features">SCROLL TO EXPLORE <IconChevronDown size={15} /></a>
      </section>

      <section className="status-wrap" id="join">
        <div className="status-card">
          <div className="status-left">
            <div className="status-icon"><IconSwords size={25} /></div>
            <div><span className="mini-label">SERVER ADDRESS</span><strong>{FULL_ADDRESS}</strong></div>
          </div>
          <button className="copy-btn" onClick={copyAddress}>{copied ? <><IconCheck size={17} /> COPIED</> : <><IconCopy size={17} /> COPY IP</>}</button>
          <div className="status-divider" />
          <div className="status-right">
            <span className={server?.online ? "status-indicator online" : "status-indicator"} />
            <div><span className="mini-label">SERVER STATUS</span><strong>{server ? (server.online ? "ONLINE" : "OFFLINE") : "CHECKING..."}</strong></div>
          </div>
          <div className="players-count"><IconUsers size={18} /><strong>{server?.players ?? "—"}</strong><span>PLAYERS</span></div>
        </div>
        <p className="status-note">Java and Bedrock players are welcome. Use the address above to connect.</p>
      </section>

      <section className="features section" id="features">
        <div className="section-heading">
          <span className="section-kicker">WHY TABAHIMC</span>
          <h2>MORE THAN JUST<br /><span>A SERVER.</span></h2>
          <p>Find your people, build your story, and be part of a growing Minecraft community.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card feature-card-main">
            <div className="feature-icon"><IconSwords size={26} /></div>
            <span className="card-index">01 / GAMEPLAY</span>
            <h3>MAKE YOUR<br />MARK.</h3>
            <p>Jump into the action, take on challenges, and create a story worth remembering.</p>
            <span className="card-decoration">⚔</span>
          </article>
          <article className="feature-card">
            <div className="feature-icon"><IconUsers size={26} /></div>
            <span className="card-index">02 / COMMUNITY</span>
            <h3>PLAY<br />TOGETHER.</h3>
            <p>Meet new players, team up with friends, and grow with the TABAHIMC community.</p>
            <span className="card-decoration">✦</span>
          </article>
          <article className="feature-card">
            <div className="feature-icon"><IconBolt size={26} /></div>
            <span className="card-index">03 / ADVENTURE</span>
            <h3>YOUR NEXT<br />CHAPTER.</h3>
            <p>There is always something new to explore. Your next adventure starts here.</p>
            <span className="card-decoration">➜</span>
          </article>
        </div>
      </section>

      <section className="community-band" id="community">
        <div className="community-pattern" />
        <div className="community-content">
          <span className="section-kicker">STAY CONNECTED</span>
          <h2>THE COMMUNITY<br /><span>MAKES THE SERVER.</span></h2>
          <p>Get updates, meet other players, ask for support, and create a ticket with our team.</p>
          <a className="btn btn-primary" href={DISCORD_URL} target="_blank" rel="noreferrer"><IconBrandDiscord size={19} /> JOIN THE DISCORD <IconArrowUpRight size={17} /></a>
        </div>
        <div className="community-stamp"><IconBrandDiscord size={42} /><span>TABAHI<br />COMMUNITY</span></div>
      </section>

      <section className="store section" id="store">
        <div className="store-heading">
          <div><span className="section-kicker">SUPPORT THE NETWORK</span><h2>LEVEL UP<br /><span>YOUR JOURNEY.</span></h2></div>
          <p>Want to support the server? Explore available ranks and contact our team to place an order.</p>
        </div>
        <div className="rank-grid">
          {ranks.map((rank, index) => (
            <article className={`rank-card rank-${rank.tone}`} key={rank.name}>
              <div className="rank-top"><span>RANK 0{index + 1}</span><IconShoppingBag size={18} /></div>
              <h3>{rank.name}</h3>
              <div className="rank-pricing"><del className="rank-original-price">{rank.originalPrice}</del><strong className="rank-price">{rank.price}</strong><span className="rank-discount-tag">25% OFF</span></div>
              <p>{rank.perks}</p>
              <a href={DISCORD_URL} target="_blank" rel="noreferrer">CREATE TICKET <IconArrowUpRight size={15} /></a>
            </article>
          ))}
        </div>
        <p className="store-footnote">All purchases are handled through an official Discord ticket. Please confirm rank details and payment instructions with staff before paying.</p>
      </section>


      <section className="network-sections section" id="leaderboard">
        <div className="section-heading">
          <span className="section-kicker">THE TOP PLAYERS</span>
          <h2>LEAVE YOUR<br /><span>LEGACY.</span></h2>
          <p>Compete, climb the rankings, and make your name known across TABAHIMC.</p>
        </div>
        <div className="info-panel leaderboard-panel">
          <div className="panel-symbol"><IconUsers size={27} /></div>
          <div>
            <span className="mini-label">PLAYER LEADERBOARD</span>
            <h3>RANKINGS ARE GETTING READY</h3>
            <p>Live player rankings will appear here once the server leaderboard data source is connected. No placeholder scores or made-up player stats.</p>
          </div>
          <span className="coming-tag">COMING SOON</span>
        </div>
      </section>

      <section className="network-sections section" id="staff">
        <div className="section-heading">
          <span className="section-kicker">THE PEOPLE BEHIND THE NETWORK</span>
          <h2>MEET THE<br /><span>STAFF TEAM.</span></h2>
          <p>Our team helps keep the community welcoming, fair, and running smoothly.</p>
        </div>
        <div className="staff-grid">
          {[
            { role: "FOUNDER", name: "NOTSIDHUXDD" },
            { role: "SR DEVELOPER", name: "CRAFTWOODS" },
            { role: "HEAD ADMIN", name: "𝒶𝓎𝑒𝓈𝒽𝓊" },
          ].map((member) => (
            <article className="staff-card" key={member.role}>
              <div className="staff-avatar"><IconShieldCheck size={30} /></div>
              <span className="card-index">TABAHIMC TEAM</span>
              <h3>{member.role}</h3>
              <p>{member.name}</p>
              <span className="staff-pending">OFFICIAL STAFF</span>
            </article>
          ))}
        </div>
      </section>

      <section className="network-sections section" id="news">
        <div className="store-heading">
          <div><span className="section-kicker">WHAT&apos;S HAPPENING</span><h2>NEWS &<br /><span>EVENTS.</span></h2></div>
          <p>Keep an eye on this space for network updates, event announcements, and community news.</p>
        </div>
        <div className="news-grid">
          <article className="news-card news-featured">
            <span className="news-label">NETWORK UPDATES</span>
            <h3>THE NEXT CHAPTER OF TABAHIMC</h3>
            <p>Check our Discord for the latest confirmed server updates, maintenance notices, and announcements.</p>
            <a href={DISCORD_URL} target="_blank" rel="noreferrer">VIEW ANNOUNCEMENTS <IconArrowUpRight size={15} /></a>
          </article>
          <article className="news-card">
            <span className="news-label">COMMUNITY EVENTS</span>
            <h3>EVENTS & TOURNAMENTS</h3>
            <p>Event dates and details will be posted here after they are officially announced.</p>
            <a href={DISCORD_URL} target="_blank" rel="noreferrer">CHECK DISCORD <IconArrowUpRight size={15} /></a>
          </article>
        </div>
      </section>

      <section className="network-sections section" id="vote">
        <div className="vote-panel">
          <div>
            <span className="section-kicker">SUPPORT THE SERVER</span>
            <h2>VOTE FOR<br /><span>TABAHIMC.</span></h2>
            <p>Voting links will be added when the official server listing pages are ready. Follow Discord for the confirmed links and voting announcements.</p>
            <a className="btn btn-primary" href={DISCORD_URL} target="_blank" rel="noreferrer">GET VOTING UPDATES <IconArrowUpRight size={17} /></a>
          </div>
          <div className="vote-mark"><IconBolt size={66} /></div>
        </div>
      </section>

      <section className="network-sections section" id="rules">
        <div className="section-heading">
          <span className="section-kicker">PLAY FAIR. RESPECT EVERYONE.</span>
          <h2>RULES &<br /><span>FAQ.</span></h2>
          <p>A quick community guide. Check the official Discord rules for the complete, current server policy.</p>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>Be respectful to other players <IconChevronDown size={18} /></summary>
            <p>Harassment, hate speech, threats, and targeted abuse are not welcome. Treat players and staff respectfully.</p>
          </details>
          <details className="faq-item">
            <summary>No cheating or unfair advantages <IconChevronDown size={18} /></summary>
            <p>Do not use cheats, hacked clients, exploits, or other tools that create an unfair advantage. Follow the official server policy.</p>
          </details>
          <details className="faq-item">
            <summary>How do I join the server? <IconChevronDown size={18} /></summary>
            <p>Copy the server address from the Live Server Dashboard and use it in your Minecraft multiplayer server list. Check Discord for connection help.</p>
          </details>
          <details className="faq-item">
            <summary>How do I get support or report an issue? <IconChevronDown size={18} /></summary>
            <p>Join our Discord and create a support ticket with the details of your question or issue.</p>
          </details>
          <details className="faq-item">
            <summary>How do rank purchases work? <IconChevronDown size={18} /></summary>
            <p>Create a ticket in the official Discord and confirm the rank, price, and payment instructions with staff before making any payment.</p>
          </details>
        </div>
      </section>

      <section className="final-cta">
        <div className="cta-glow" />
        <span className="section-kicker">YOUR ADVENTURE STARTS HERE</span>
        <h2>READY TO<br /><span>JOIN THE FIGHT?</span></h2>
        <a className="btn btn-primary" href="#join">CONNECT TO TABAHIMC <IconArrowUpRight size={18} /></a>
      </section>

      <div className={themeOpen ? "theme-dock theme-dock-open" : "theme-dock"}>
        {themeOpen && (
          <div className="theme-popover" id="theme-options">
            <div className="theme-popover-heading"><span>COLOR THEME</span><button type="button" onClick={() => setThemeOpen(false)} aria-label="Close color settings"><IconX size={15} /></button></div>
            <div className="theme-swatches">
              {colorThemes.map((theme) => (
                <button key={theme.name} type="button" className={themeName === theme.name ? "theme-swatch selected" : "theme-swatch"} onClick={() => setThemeName(theme.name)} aria-label={theme.name + " theme"} aria-pressed={themeName === theme.name} title={theme.name}>
                  <span style={{ background: theme.accent }} />
                  <small>{theme.name}</small>
                  {themeName === theme.name && <IconCheck size={13} />}
                </button>
              ))}
            </div>
          </div>
        )}
        <button className="theme-toggle" type="button" onClick={() => setThemeOpen(!themeOpen)} aria-expanded={themeOpen} aria-controls="theme-options" aria-label="Customize website colors">
          <IconPalette size={18} /><span>COLORS</span>
        </button>
      </div>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">T<span>.</span></span>
          <span className="brand-name">TABAHI<span>MC</span><small>NETWORK</small></span>
        </a>
        <p>© {new Date().getFullYear()} TABAHIMC NETWORK. ALL RIGHTS RESERVED.</p>
        <a href={DISCORD_URL} target="_blank" rel="noreferrer" aria-label="TABAHIMC Discord"><IconBrandDiscord size={21} /></a>
      </footer>
    </main>
  );
}
