import Compare from "@/components/Compare";
import CopyCmd from "@/components/CopyCmd";
import Downloads from "@/components/Downloads";
import Embers from "@/components/Embers";
import Gallery from "@/components/Gallery";
import HeroDownload from "@/components/HeroDownload";
import * as I from "@/components/Icons";
import LooksTabs from "@/components/LooksTabs";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Zoom from "@/components/Zoom";
import { asset, CREATE_URL, ISSUES_URL, KOFI_URL, LICENSE_URL, POLICY_URL, RELEASES_URL, REPO_URL, SITE_URL } from "@/lib/site";

const TEXTURES = ["leather", "marble", "plate", "stone", "bark", "wood", "damask", "hide", "starchart", "fur"];
const TEXTURE_NAME: Record<string, string> = { starchart: "Star chart" };

const RINGS: [string, string][] = [
  ["necromancer", "Necromancer"],
  ["paladin", "Paladin"],
  ["druid", "Druid"],
  ["wizard", "Wizard"],
  ["shaman", "Shaman"],
  ["enchanter", "Enchanter"],
];

const TOUR = [
  { file: "my-uis", caption: "My UIs" },
  { file: "forge-start", caption: "Pick a starting look" },
  { file: "forge-fantasy", caption: "16 class themes" },
  { file: "forge-colors", caption: "33 color sets" },
  { file: "forge-backgrounds", caption: "Backgrounds and textures" },
  { file: "forge-icons", caption: "Buttons and icons" },
  { file: "forge-spellbar", caption: "Spell bars" },
  { file: "forge-bags", caption: "All your bags in one window" },
  { file: "forge-player", caption: "Player window options" },
  { file: "forge-target", caption: "Target window" },
  { file: "forge-group", caption: "Group window" },
  { file: "settings-backups", caption: "Backups" },
  { file: "icons", caption: "Neon and fantasy icons" },
  { file: "fantasy-parts", caption: "Fantasy item slots" },
];

const INGAME = [
  { file: "01-bank-and-bags", caption: "Bank and bags, color-coded" },
  { file: "02-starfield-equipment", caption: "Starfield background" },
  { file: "03-ember-bags", caption: "Cracked ember texture" },
  { file: "04-map-equipment", caption: "Map texture" },
  { file: "05-neon-purple-bank", caption: "Neon purple with the stats panel" },
  { file: "06-crimson-bank-bags", caption: "Crimson with the big clock" },
];

const MORE = [
  { icon: I.Group, title: "Group window", text: "All 7 member rows, F keys, and your stats, equipment and bags right beside your group. Still being tested." },
  { icon: I.Hourglass, title: "Buff and song windows", text: "Icons with names or on their own, in columns or rows, any size, with or without a frame." },
  { icon: I.Gem, title: "Spell bars", text: "A spell bar for every class, from shields and prayer beads to lightning and a lyre with floating notes, plus a glowing Galaxy bar. Many are animated." },
  { icon: I.Cursor, title: "Cursors", text: "Neon or fantasy mouse cursors." },
  { icon: I.Compass, title: "Compass and clock", text: "Show only what you want: zone, location, game time or real time. Or just a big clock." },
  { icon: I.Book, title: "Spellbooks", text: "A starry spellbook or an old leather one." },
  { icon: I.Droplet, title: "Health and mana bars", text: "Animated bars that look like liquid." },
  { icon: I.Layout, title: "Window layouts", text: "Ready-made window layouts for screens from 720p to 4K." },
  { icon: I.Sparkle, title: "Button colors", text: "Pick the color of the close, minimize and help buttons." },
  { icon: I.Archive, title: "Trash and hidden UIs", text: "Deleted UIs wait in the Trash so you can bring them back. Hide the ones you don't use right now." },
  { icon: I.Refresh, title: "Rebuild all", text: "After a game update, rebuild every UI you've made with one button." },
  { icon: I.Rune, title: "Rename any time", text: "Save a UI under a new name and its game folder is renamed too, with your characters switched over." },
];

const FAQ: [string, React.ReactNode][] = [
  ["Is EQL Forge free?", <>Yes. No ads, no accounts, nothing to pay for. The code is public, so anyone can check what it does.</>],
  [
    "Does it change my game files?",
    <>No. Your UI is saved as a new folder next to the game&apos;s own UI. To go back to the normal UI, type <code>/loadskin default_modern 1</code> in game.</>,
  ],
  [
    "Is a custom UI allowed?",
    <>Custom UIs are a normal part of the game. You load them with the game&apos;s own <code>/loadskin</code> command. EQL Forge only makes the UI. It doesn&apos;t run while you play.</>,
  ],
  ["What happens after a game patch?", <>If a patch changes the UI, open EQL Forge, open your UI and press <b>Rebuild</b>. Your choices are kept.</>],
  [
    "Can I share my UI with friends?",
    <>Yes. Send them the share file from My UIs. It only has your choices in it, so their EQL Forge builds the UI from their own game.</>,
  ],
  [
    "Why does Windows warn me when I install it?",
    <>Windows shows this warning for new programs that aren&apos;t signed yet. Signing is on the way. Until then, click <b>More info</b>, then <b>Run anyway</b>.</>,
  ],
  [
    "Does it work on Windows 7 or 8?",
    <>The app doesn&apos;t. It needs Windows 10 or 11, because the Microsoft WebView2 it uses to show its window no longer supports Windows 7 and 8. You can still <a href={CREATE_URL}>make your UI in your browser</a>, with an up-to-date Chrome or Firefox for your Windows.</>,
  ],
  [
    "Can I make a UI without installing anything?",
    <>Yes. <a href={CREATE_URL}>Make it in your browser</a>: pick your game&apos;s <code>uifiles</code> folder, choose your look and download the finished UI as a zip. The app does more: it finds your game, installs your UI for you, backs up your settings and rebuilds after patches.</>,
  ],
  [
    "Does the browser version upload my game files?",
    <>No. Everything happens on your computer. Your browser may use the word &quot;upload&quot; when you pick the folder, but nothing is sent anywhere.</>,
  ],
  ["My Mac won't open it.", <>The first time, right-click EQL Forge in Applications, choose <b>Open</b>, then confirm.</>],
  [
    "Does it collect any data?",
    <>No. The only thing it checks online is whether a new version is out. You can turn that off in <b>Settings &amp; Backups → About</b>.</>,
  ],
  [
    "My chat windows disappeared after loading a UI.",
    <>Go to character select and log back in. If anything else looks wrong, open <b>Settings &amp; Backups</b> in EQL Forge and restore a backup.</>,
  ],
  [
    "Can I mix neon and fantasy pieces?",
    <>Yes. Borders, buttons, icons, item slots, bars and more can each be neon, fantasy or the game&apos;s own style.</>,
  ],
  [
    "EQL Forge can't find my game.",
    <>It checks the usual places, like Steam and the game&apos;s launcher (and Lutris or Wine on Linux). If it still can&apos;t find it, pick the folder that has <code>eqgame.exe</code> in it.</>,
  ],
];

function Head({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="head reveal">
      <h2 className="gilded">{title}</h2>
      <I.Divider />
      {children && <p>{children}</p>}
    </div>
  );
}

function Feature(p: { title: string; flip?: boolean; media: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={`feature reveal${p.flip ? " flip" : ""}`}>
      <div>
        <h3>{p.title}</h3>
        {p.children}
      </div>
      <div>{p.media}</div>
    </div>
  );
}
// Tells search engines what EQL Forge is (free software for Windows, Linux and Mac).
const STRUCTURED = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "EQL Forge",
  description: "Make your own custom UI for EverQuest Legends. Pick a look, choose your colors and press Build.",
  url: SITE_URL,
  image: `${SITE_URL}/img/og.jpg`,
  applicationCategory: "GameApplication",
  operatingSystem: "Windows, Linux, macOS",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@type": "Organization", name: "Lokisoft" },
  downloadUrl: `${SITE_URL}/#download`,
  license: LICENSE_URL,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED) }} />
      <Nav />
      <Reveal />
      <main id="top">
        {/* ---------------- hero ---------------- */}
        <section className="hero">
          <Embers />
          <div className="wrap">
            <div>
              <div className="tag">For EverQuest Legends</div>
              <h1 className="gilded">EQL Forge</h1>
              <p className="lead">
                Make your own custom UI in a few clicks. Pick a look, choose your colors and press <b>Build</b>. No art or computer skills
                needed.
              </p>
              <HeroDownload />
            </div>
            <div className="fan" aria-label="Three looks made with EQL Forge">
              <figure>
                <img src={asset("/img/looks/neon-purple.webp")} alt="Neon look" width={360} height={606} />
                <figcaption>Neon</figcaption>
              </figure>
              <figure>
                <img src={asset("/img/looks/fantasy-paladin.webp")} alt="Fantasy paladin look" width={360} height={606} fetchPriority="high" />
                <figcaption>Fantasy</figcaption>
              </figure>
              <figure>
                <img src={asset("/img/looks/classic-velvet.webp")} alt="Classic royal velvet look" width={360} height={606} />
                <figcaption>Classic</figcaption>
              </figure>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden>
            Enter
            <span />
          </div>
        </section>

        {/* ---------------- how it works ---------------- */}
        <section id="how">
          <div className="wrap">
            <Head title="How it works">
              EQL Forge makes your UI as a new folder in your game folder. You switch to it in game with one command.
            </Head>
            <div className="pillars">
              {[
                { icon: I.Anvil, title: "Made on your PC", text: "Your UI is made from the game already on your computer. Nothing is downloaded from anywhere else." },
                { icon: I.Lock, title: "Your game stays safe", text: "The game's own UI is never changed. You can switch back to it any time." },
                { icon: I.Refresh, title: "Easy after patches", text: "If a patch changes the UI, open EQL Forge and press Rebuild." },
                { icon: I.Shield, title: "Settings backed up", text: "Before EQL Forge changes a game setting, it saves a copy you can restore." },
              ].map(({ icon: Icon, title, text }, i) => (
                <div key={title} className="frame pillar reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                  <div className="glyph"><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- looks ---------------- */}
        <section id="looks" className="band">
          <div className="wrap">
            <Head title="Pick a look">Start from one of three styles, then change anything you like.</Head>
            <div className="reveal">
              <LooksTabs />
            </div>
            <div className="banner reveal">
              <div className="shot">
                <img src={asset("/img/app/looks.webp")} alt="Six looks made with EQL Forge" width={2272} height={682} loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- features ---------------- */}
        <section id="features">
          <div className="wrap">
            <Head title="Features">Change as much or as little as you like.</Head>

            <Feature title="See it before you build it" media={<Zoom file="forge-spellbar" caption="The preview follows the page you're on" />}>
              <p>
                The preview shows what the page you&apos;re on changes: the spell bar on the spell bar page, your player window on the player window
                page, and so on. Windows are drawn from your own game files, and spell bars, liquid bars and target rings move the way they do in game.
                One click shows every window together.
              </p>
            </Feature>

            <Feature flip title="Any colors you like" media={<Zoom file="forge-colors" caption="All the color sets" />}>
              <p>Choose from 33 ready-made color sets, one for every class, or pick your own colors. Save your favorites to use again.</p>
            </Feature>

            <Feature
              title="Backgrounds"
              media={
                <>
                  <Zoom file="forge-backgrounds" caption="Backgrounds" />
                  <div className="tiles">
                    {TEXTURES.map((t) => (
                      <figure key={t}>
                        <img src={asset(`/img/textures/${t}.jpg`)} alt={`${TEXTURE_NAME[t] ?? t} texture`} width={256} height={256} loading="lazy" />
                        <figcaption style={{ textTransform: "capitalize" }}>{TEXTURE_NAME[t] ?? t}</figcaption>
                      </figure>
                    ))}
                  </div>
                </>
              }
            >
              <p>Space backgrounds, 10 textures you can recolor, or any picture of your own.</p>
            </Feature>

            <Feature flip title="Borders, buttons and icons" media={<Compare part="icons" alt="Toolbar, EQL and store buttons and difficulty selector" />}>
              <p>
                Glowing or simple borders, metal or tinted title bars, and neon or fantasy icons for the toolbar, the EQL and store buttons and the
                difficulty selector. Use the switch to compare.
              </p>
            </Feature>

            <Feature
              title="Item slots and spell gems"
              media={
                <div className="pair">
                  <Compare part="slots" alt="Item slots" />
                  <Compare part="art" alt="Window art" />
                </div>
              }
            >
              <p>Item slots, hotbuttons and spell gems drawn to match your look. Use the switches to compare neon and fantasy.</p>
            </Feature>

            <Feature flip title="All your bags in one window" media={<Zoom file="forge-bags" caption="Bags and bank" />}>
              <p>
                Every bag in one window, each with its own color, so you always know where an item is. Your bank gets the same. EQL Forge can read
                your real bag sizes from the game, so everything fits. Prefer the game&apos;s own inventory? Keep it, and just add the Bags and
                Bank tabs.
              </p>
            </Feature>

            <Feature
              title="Player and target windows"
              media={
                <>
                  <Zoom file="forge-player" caption="Player window options" />
                  <div className="bars-demo" aria-hidden>
                    <div>
                      <div className="bars-box attack">
                        <div className="nm">Your character</div>
                        <i className="hp" />
                        <i className="mp" />
                        <i className="en" />
                      </div>
                      <div className="lbl">Flashes while auto attack is on</div>
                    </div>
                    <div>
                      <div className="bars-box con">
                        <div className="nm">a gnoll pup</div>
                        <i className="hp" />
                      </div>
                      <div className="lbl">Shows your target&apos;s con color</div>
                    </div>
                  </div>
                </>
              }
            >
              <ul>
                <li>A stats panel with the stats you choose, including unspent AA</li>
                <li>Item slots on your player window, like your weapons</li>
                <li>A red border that flashes while auto attack is on, and crossed swords next to your class</li>
                <li>A border around your target in its con color</li>
                <li>Bigger buff icons, so your DoTs and debuffs are easy to spot</li>
                <li>Buffs above, below or hidden, and a wider pet window</li>
              </ul>
            </Feature>
          </div>
        </section>

        {/* ---------------- rings ---------------- */}
        <section className="band tight">
          <div className="wrap">
            <Head title="Target rings">Glowing rings, or a ring for each class. They always show your target&apos;s con color.</Head>
            <div className="rings reveal">
              {RINGS.map(([f, name]) => (
                <figure key={f}>
                  <div className="disc">
                    <img src={asset(`/img/rings/${f}.png`)} alt={`${name} target ring`} width={256} height={256} loading="lazy" />
                  </div>
                  <figcaption>{name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- and more ---------------- */}
        <section className="tight">
          <div className="wrap">
            <Head title="And more" />
            <div className="cards">
              {MORE.map(({ icon: Icon, title, text }, i) => (
                <div key={title} className="frame card reveal" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                  <div className="glyph"><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 110 }}>
              <Feature title="Save and share your UIs" media={<Zoom file="my-uis" caption="My UIs" />}>
                <p>
                  Make as many UIs as you like. To share one, send a friend a small file. It only holds your choices, so their EQL Forge builds it from
                  their own game.
                </p>
              </Feature>
              <Feature flip title="Backups and updates" media={<Zoom file="settings-backups" caption="Backups" />}>
                <p>
                  EQL Forge saves a copy of your game settings before it changes them, and you can restore any copy in one click. When a new version of
                  EQL Forge is out, it tells you and updates itself.
                </p>
              </Feature>
            </div>
          </div>
        </section>

        {/* ---------------- tour ---------------- */}
        <section id="tour" className="band">
          <div className="wrap">
            <Head title="Screenshots">Click any picture to see it bigger.</Head>
            <div className="reveal">
              <Gallery shots={TOUR} />
            </div>
          </div>
        </section>

        {/* ---------------- in game ---------------- */}
        <section id="ingame">
          <div className="wrap">
            <Head title="In game">Real screenshots from EverQuest Legends with UIs made in EQL Forge.</Head>
            <div className="reveal">
              <Gallery shots={INGAME} folder="ingame" />
            </div>
          </div>
        </section>

        {/* ---------------- getting started ---------------- */}
        <section id="start">
          <div className="wrap">
            <Head title="Getting started" />
            <div className="steps">
              <div className="frame step reveal">
                <h3>Install</h3>
                <p>
                  <a href="#download">Download EQL Forge</a> and install it. If Windows warns you, click <b>More info</b>, then <b>Run anyway</b>.
                </p>
              </div>
              <div className="frame step reveal" style={{ transitionDelay: "90ms" }}>
                <h3>Find your game</h3>
                <p>EQL Forge finds EverQuest Legends by itself. If it can&apos;t, show it your game folder.</p>
              </div>
              <div className="frame step reveal" style={{ transitionDelay: "180ms" }}>
                <h3>Make your UI</h3>
                <p>Pick a look, change what you like, then press <b>Build</b>.</p>
              </div>
              <div className="frame step reveal" style={{ transitionDelay: "270ms" }}>
                <h3>Load it in game</h3>
                <p className="small">Type this in game, with your UI&apos;s name:</p>
                <CopyCmd cmd="/loadskin YourUIName 1" />
                <p className="small">Use 0 instead of 1 to also use EQL Forge&apos;s window layout. This moves your windows.</p>
              </div>
            </div>
            <div className="notes">
              <div className="frame pad reveal">
                <h3>Going back to the normal UI</h3>
                <p className="muted">Type this in game:</p>
                <CopyCmd cmd="/loadskin default_modern 1" />
              </div>
              <div className="frame pad reveal" style={{ transitionDelay: "90ms" }}>
                <h3>After a game patch</h3>
                <p className="muted" style={{ margin: 0 }}>
                  Open EQL Forge, open your UI and press <b>Rebuild</b>. If something looks wrong, go to <b>Settings &amp; Backups</b> and restore a
                  backup.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- download ---------------- */}
        <section id="download" className="download band">
          <div className="wrap">
            <Head title="Download" />
            <div className="reveal">
              <Downloads />
            </div>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section id="faq">
          <div className="wrap">
            <Head title="Questions" />
            <div className="faq reveal">
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- support + open source ---------------- */}
        <section className="tight">
          <div className="wrap">
            <div className="notes" style={{ marginTop: 0 }}>
              <div className="frame cta reveal">
                <div className="cta-glow" />
                <h3 style={{ fontSize: 28 }}>Support EQL Forge</h3>
                <p className="muted">EQL Forge is free. If you&apos;d like to say thanks, you can buy me a coffee. Totally optional.</p>
                <div className="ctas">
                  <a className="btn" href={KOFI_URL} target="_blank" rel="noreferrer"><I.Coffee />Buy me a coffee</a>
                </div>
              </div>
              <div className="frame cta reveal" style={{ transitionDelay: "90ms" }}>
                <div className="cta-glow" />
                <h3 style={{ fontSize: 28 }}>Found a problem?</h3>
                <p className="muted">Let me know on GitHub. Please say which version of EQL Forge you have (Settings &amp; Backups → About).</p>
                <div className="ctas">
                  <a className="btn" href={ISSUES_URL} target="_blank" rel="noreferrer"><I.Github />Report a problem</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <a className="brand" href="#top">
              <img src={asset("/img/icon.png")} alt="" width={40} height={40} />
              <span>
                <b className="gilded">EQL Forge</b>
                <small>by Lokisoft</small>
              </span>
            </a>
            <p className="muted small" style={{ marginTop: 14, maxWidth: 380 }}>
              Make your own EverQuest Legends UI.
            </p>
          </div>
          <div>
            <h4>The app</h4>
            <ul>
              <li><a href="#download">Download</a></li>
              <li><a href={RELEASES_URL} target="_blank" rel="noreferrer">All releases</a></li>
              <li><a href="#start">Getting started</a></li>
              <li><a href="#faq">Questions</a></li>
            </ul>
          </div>
          <div>
            <h4>Project</h4>
            <ul>
              <li><a href={REPO_URL} target="_blank" rel="noreferrer">Source code</a></li>
              <li><a href={ISSUES_URL} target="_blank" rel="noreferrer">Report a problem</a></li>
              <li><a href={POLICY_URL} target="_blank" rel="noreferrer">Privacy</a></li>
              <li><a href={LICENSE_URL} target="_blank" rel="noreferrer">License</a></li>
              <li><a href={KOFI_URL} target="_blank" rel="noreferrer">Support on Ko-fi</a></li>
            </ul>
          </div>
          <div className="legal">
            © 2026 Lokisoft. EverQuest and EverQuest Legends are trademarks of Daybreak Game Company LLC. EQL Forge is a fan-made tool. It is not
            made or supported by Daybreak, and it contains no game files.
          </div>
        </div>
      </footer>
    </>
  );
}
