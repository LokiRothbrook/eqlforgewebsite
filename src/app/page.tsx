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
import { asset, ISSUES_URL, KOFI_URL, LICENSE_URL, POLICY_URL, RELEASES_URL, REPO_URL } from "@/lib/site";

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
  { file: "forge-fantasy", caption: "Sixteen fantasy class themes" },
  { file: "forge-colors", caption: "33 color presets" },
  { file: "forge-backgrounds", caption: "Backgrounds and textures" },
  { file: "forge-icons", caption: "Buttons, icons and close-ups" },
  { file: "forge-bags", caption: "All your bags in one window" },
  { file: "forge-player", caption: "Player window options" },
  { file: "settings-backups", caption: "Settings backups" },
  { file: "settings-about", caption: "About and updates" },
  { file: "icons", caption: "Neon and fantasy icons" },
  { file: "fantasy-parts", caption: "Fantasy slots and window art" },
];

const MORE = [
  { icon: I.Cursor, title: "Cursors", text: "Neon or fantasy cursor sets to match your look." },
  { icon: I.Compass, title: "Compass and clock", text: "Show only the rows you want: zone, location, Norrath time and local time. Or a big digital clock." },
  { icon: I.Book, title: "Spellbooks", text: "A star-filled galaxy spellbook or a leather-bound grimoire." },
  { icon: I.Droplet, title: "Liquid bars", text: "Animated health and mana bars with a liquid shimmer." },
  { icon: I.Layout, title: "Window layouts", text: "Optional designed layouts for 720p, 1080p, 1440p and 4K screens." },
  { icon: I.Sparkle, title: "Title button colors", text: "Pick the color of the close, minimize and help buttons, or let EQL Forge choose one that stands out." },
];

const FAQ: [string, React.ReactNode][] = [
  [
    "Is EQL Forge free?",
    <>Yes, completely, and it always will be. It&apos;s open source under the MIT license. There are no ads, accounts or paid features.</>,
  ],
  [
    "Does it change my game files?",
    <>No. EQL Forge reads the game&apos;s own <code>default_modern</code> UI and writes your UI as a new folder next to it. The game&apos;s own UI files are never changed, and <code>/loadskin default_modern 1</code> always takes you back.</>,
  ],
  [
    "Is a custom UI allowed?",
    <>Custom UI skins are a standard feature of the game, loaded with its own <code>/loadskin</code> command. EQL Forge only writes a skin folder. It doesn&apos;t run alongside the game, read its memory or automate anything.</>,
  ],
  [
    "What happens when the game is patched?",
    <>If a patch changes the UI files, open EQL Forge, open your UI and press <b>Rebuild</b>. It&apos;s made again from the new files with all your choices kept.</>,
  ],
  [
    "Can I share my UI with friends?",
    <>Yes. Share the recipe: a small file with only your choices in it, never any game files. Your friend opens it in their own EQL Forge and it&apos;s built from their own install.</>,
  ],
  [
    "Why does Windows show a SmartScreen warning?",
    <>The installer isn&apos;t code-signed yet (signing through the SignPath Foundation is on the way). Choose <b>More info → Run anyway</b>. Every installer is built from the public source code by GitHub, and you can read exactly how in the <a href={POLICY_URL} target="_blank" rel="noreferrer">code signing policy</a>.</>,
  ],
  [
    "macOS says it can't open EQL Forge.",
    <>The Mac build isn&apos;t notarized by Apple. The first time, right-click EQL Forge in Applications and choose <b>Open</b>, then confirm.</>,
  ],
  [
    "Does it collect any data?",
    <>No. There&apos;s no analytics or telemetry. The only thing it asks the internet for is whether a new version is out, and you can turn that off in <b>Settings &amp; Backups → About</b>.</>,
  ],
  [
    "My chat windows disappeared after loading a skin.",
    <>Camp to character select and log back in. If anything else looks wrong, open <b>Settings &amp; Backups</b> in EQL Forge, pick a backup and press <b>Restore</b>.</>,
  ],
  [
    "Can I mix neon and fantasy parts?",
    <>Yes. Every part is its own choice: borders, title bars, buttons, scrollbars, icons, item slots, bars, window art and text can each use the game&apos;s own art, a neon style or a fantasy style.</>,
  ],
  [
    "Where does EQL Forge look for the game?",
    <>It finds EverQuest Legends on its own in most setups, including Steam, the game&apos;s launcher, and Lutris or Wine installs on Linux. If it can&apos;t, point it at the folder with <code>eqgame.exe</code> in it.</>,
  ],
];

function Head({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="gilded">{title}</h2>
      <I.Divider />
      {children && <p>{children}</p>}
    </div>
  );
}

function Feature(p: { kicker: string; title: string; flip?: boolean; media: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={`feature reveal${p.flip ? " flip" : ""}`}>
      <div>
        <span className="kicker">{p.kicker}</span>
        <h3>{p.title}</h3>
        {p.children}
      </div>
      <div>{p.media}</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <Reveal />
      <main id="top">
        {/* ---------------- hero ---------------- */}
        <section className="hero">
          <Embers />
          <div className="wrap">
            <div>
              <div className="tag">An EverQuest Legends UI builder</div>
              <h1 className="gilded">EQL Forge</h1>
              <p className="lead">
                Forge your own UI from <b>the game files already on your computer</b>. Neon, fantasy and classic looks, your own colors, all
                your bags in one window and much more. <b>No art editing. No XML.</b>
              </p>
              <HeroDownload />
            </div>
            <div className="fan" aria-label="Three looks made with EQL Forge">
              <figure>
                <img src={asset("/img/looks/neon-purple.webp")} alt="Neon look" width={360} height={606} />
                <figcaption>Neon</figcaption>
              </figure>
              <figure>
                <img src={asset("/img/looks/fantasy-paladin.webp")} alt="Fantasy paladin look" width={360} height={606} />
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

        <div className="strip">
          <div className="wrap">
            <span><I.Heart />Free and open source</span>
            <span><I.Lock />Never changes the game&apos;s files</span>
            <span><I.Refresh />Patch-proof</span>
            <span><I.Shield />Backs up your settings</span>
            <span><I.Anvil />Windows, Linux and macOS</span>
          </div>
        </div>

        {/* ---------------- how it works ---------------- */}
        <section id="how">
          <div className="wrap">
            <Head eyebrow="How it works" title="Built from your own game">
              EQL Forge reads the game&apos;s own UI from your install, applies your choices, and writes the result as a new skin folder right
              next to it. Then you load it in game with <code>/loadskin</code>.
            </Head>
            <div className="pillars">
              {[
                { icon: I.Anvil, title: "Forged on your PC", text: "Nothing from the game is shipped, downloaded or uploaded. Every skin is built from your own copy of the game." },
                { icon: I.Lock, title: "Game files untouched", text: "Your UI is its own folder. /loadskin default_modern 1 always takes you back to the game's UI." },
                { icon: I.Refresh, title: "Patch-proof", text: "When a patch changes the UI files, press Rebuild and your UI is made again with all your choices." },
                { icon: I.Shield, title: "Settings kept safe", text: "Every change to your game settings files is backed up first, and any backup restores in one click." },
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
            <Head eyebrow="Choose your path" title="Three looks, endless UIs">
              Start from Classic, Neon or one of sixteen Fantasy class themes, then change anything you like. The preview is drawn from your own
              game files and updates as you go.
            </Head>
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
            <Head eyebrow="The armory" title="Every part, your way">
              Each piece of the UI is its own choice. Mix and match until it feels like yours.
            </Head>

            <Feature kicker="Start from a look" title="Sixteen class themes" media={<Zoom file="forge-fantasy" caption="Fantasy class themes" />}>
              <p>
                Every Fantasy class theme comes with its own colors and a textured background. Pick one as a starting point and change anything from
                there, or start from Neon or Classic instead.
              </p>
              <ul>
                <li><b>Live preview</b> drawn from your own game files</li>
                <li><b>Close-ups</b> of each part before you build</li>
                <li><b>Undo anything</b> by picking the game&apos;s own part again</li>
              </ul>
            </Feature>

            <Feature flip kicker="Colors" title="33 presets and any color you like" media={<Zoom file="forge-colors" caption="All the color presets" />}>
              <p>
                Ready-made color presets for Neon, Classic and every class, any main and accent color you like, and your own saved color sets to reuse
                across UIs.
              </p>
            </Feature>

            <Feature
              kicker="Backgrounds"
              title="Nebulas, starfields and fine materials"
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
              <p>
                Nebula and starfield backgrounds, ten recolorable fantasy textures (each in your own colors or its natural ones), or any picture of your
                own, made into a seamless tile.
              </p>
            </Feature>

            <Feature flip kicker="Borders and title bars" title="Frames fit for a hero" media={<Compare part="icons" alt="Toolbar, EQL and store buttons and difficulty selector" />}>
              <ul>
                <li><b>Glowing neon borders</b>, simple line borders, or the game&apos;s own</li>
                <li><b>Tinted or metal title bars</b> with a pulsing gem</li>
                <li><b>Your own color</b> for the close, minimize and help buttons</li>
                <li><b>Neon line icons or engraved metal medallions</b> for the toolbar, the EQL and store buttons and the difficulty selector</li>
                <li><b>Glass buttons</b> and rounded scrollbars</li>
              </ul>
            </Feature>

            <Feature
              kicker="Slots and window art"
              title="Item slots, hotbuttons and spell gems"
              media={
                <div className="pair">
                  <Compare part="slots" alt="Item slots" />
                  <Compare part="art" alt="Window art" />
                </div>
              }
            >
              <p>
                Item slots, hotbuttons and spell gems drawn to match your look, plus window art, health and mana bars and text that each use the
                game&apos;s own style or a new one. Flip between the neon and fantasy versions to compare.
              </p>
            </Feature>

            <Feature flip kicker="Inventory" title="All your bags in one window" media={<Zoom file="forge-bags" caption="Bags and bank" />}>
              <p>
                Every inventory bag in one window, color-coded so you always know which bag an item is in, plus matching bank windows with a bank bag
                bar.
              </p>
              <ul>
                <li><b>Fits your real bags:</b> EQL Forge reads your bag sizes from the game (<code>/outputfile inventory</code>)</li>
                <li><b>Neon or Classic color sets</b>, or pick each bag&apos;s color yourself</li>
                <li><b>Filled or border-only</b> slots</li>
              </ul>
            </Feature>

            <Feature
              kicker="Player, target and pet"
              title="Know what's happening at a glance"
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
                      <div className="lbl">Auto attack on: the border flashes</div>
                    </div>
                    <div>
                      <div className="bars-box con">
                        <div className="nm">a gnoll pup</div>
                        <i className="hp" />
                      </div>
                      <div className="lbl">Target border in its con color</div>
                    </div>
                  </div>
                </>
              }
            >
              <ul>
                <li><b>A stats panel</b> on your player window (small on either side, or large above or below) with the stats you pick, including unspent AA points</li>
                <li><b>Item slots on your player window:</b> primary, secondary and range, or any worn or bag slot, in the size and position you choose</li>
                <li><b>Auto attack border</b> that flashes while you&apos;re attacking, at the speed you like</li>
                <li><b>Con border</b> on the target window in your target&apos;s con color, each border up to 16 px thick</li>
                <li><b>Buffs</b> on top, on the bottom or off, % next to your bars, and a wider pet window with HP numbers</li>
              </ul>
            </Feature>
          </div>
        </section>

        {/* ---------------- rings ---------------- */}
        <section className="band tight">
          <div className="wrap">
            <Head eyebrow="Target rings" title="A ring for every class">
              Neon plasma rings, or a ring for every class from the fantasy themes, always in your target&apos;s con color.
            </Head>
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
            <Head eyebrow="And more" title="Little things that matter" />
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
              <Feature kicker="Your UIs" title="Saved, rebuilt and shared" media={<Zoom file="my-uis" caption="My UIs" />}>
                <p>
                  Keep as many UIs as you like. Edit, rebuild, duplicate or share them. A shared recipe holds only your choices, never game files, so
                  friends open it in their own EQL Forge and it&apos;s built from their own install.
                </p>
              </Feature>
              <Feature flip kicker="Peace of mind" title="Backups and one-click updates" media={<Zoom file="settings-backups" caption="Settings and backups" />}>
                <ul>
                  <li><b>Back up and restore</b> <code>eqclient.ini</code> and your characters&apos; UI and window settings</li>
                  <li><b>Choose how many</b> automatic backups to keep</li>
                  <li><b>Edit common settings</b> safely</li>
                  <li><b>Updates itself:</b> EQL Forge tells you when a new version is out and installs it with one click (or turn the check off)</li>
                </ul>
              </Feature>
            </div>
          </div>
        </section>

        {/* ---------------- tour ---------------- */}
        <section id="tour" className="band">
          <div className="wrap">
            <Head eyebrow="A look inside" title="Tour the forge">
              Click any screenshot to see it full size. Use the arrow keys to page through.
            </Head>
            <div className="reveal">
              <Gallery shots={TOUR} />
            </div>
          </div>
        </section>

        {/* ---------------- getting started ---------------- */}
        <section id="start">
          <div className="wrap">
            <Head eyebrow="Your quest begins" title="Getting started" />
            <div className="steps">
              <div className="frame step reveal">
                <h3>Install</h3>
                <p>
                  <a href="#download">Download EQL Forge</a> for your system and install it. On Windows you may need <b>More info → Run anyway</b> the
                  first time.
                </p>
              </div>
              <div className="frame step reveal" style={{ transitionDelay: "90ms" }}>
                <h3>Find your game</h3>
                <p>
                  EQL Forge looks for EverQuest Legends on its own. If it can&apos;t find it, point it at the folder with <code>eqgame.exe</code> in it.
                </p>
              </div>
              <div className="frame step reveal" style={{ transitionDelay: "180ms" }}>
                <h3>Forge your UI</h3>
                <p>Pick a starting look, change anything you like, and press <b>Build</b>. Your UI is written to the game&apos;s <code>uifiles</code> folder.</p>
              </div>
              <div className="frame step reveal" style={{ transitionDelay: "270ms" }}>
                <h3>Load it in game</h3>
                <p className="small">Keep your window positions:</p>
                <CopyCmd cmd="/loadskin YourUIName 1" />
                <p className="small">Or use the designed layout (resets positions):</p>
                <CopyCmd cmd="/loadskin YourUIName 0" />
              </div>
            </div>
            <div className="notes">
              <div className="frame pad reveal">
                <h3>Going back</h3>
                <p className="muted">The game&apos;s own UI is always one command away:</p>
                <CopyCmd cmd="/loadskin default_modern 1" />
              </div>
              <div className="frame pad reveal" style={{ transitionDelay: "90ms" }}>
                <h3>After a patch, or if something goes wrong</h3>
                <p className="muted" style={{ marginBottom: 10 }}>
                  <b style={{ color: "var(--text)" }}>After a game patch:</b> open EQL Forge, open your UI and press <b>Rebuild</b>.
                </p>
                <p className="muted" style={{ margin: 0 }}>
                  <b style={{ color: "var(--text)" }}>If something looks wrong:</b> open <b>Settings &amp; Backups</b>, pick a backup and press{" "}
                  <b>Restore</b>. If chat windows disappear after loading a skin, camp to character select and log back in.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- download ---------------- */}
        <section id="download" className="download band">
          <div className="wrap">
            <Head eyebrow="Claim your copy" title="Download EQL Forge" />
            <div className="reveal">
              <Downloads />
            </div>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section id="faq">
          <div className="wrap">
            <Head eyebrow="Questions" title="Frequently asked" />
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
                <span className="eyebrow">Support</span>
                <h3 style={{ fontSize: 28 }}>Free, and always will be</h3>
                <p className="muted">
                  If EQL Forge made your UI better and you&apos;d like to say thanks, you can buy me a coffee. Totally optional.
                </p>
                <div className="ctas">
                  <a className="btn" href={KOFI_URL} target="_blank" rel="noreferrer"><I.Coffee />Buy me a coffee</a>
                </div>
              </div>
              <div className="frame cta reveal" style={{ transitionDelay: "90ms" }}>
                <div className="cta-glow" />
                <span className="eyebrow">Open source</span>
                <h3 style={{ fontSize: 28 }}>Made in the open</h3>
                <p className="muted">
                  Read the code, report a bug or suggest an idea. Please include your EQL Forge version (Settings &amp; Backups → About).
                </p>
                <div className="ctas">
                  <a className="btn" href={REPO_URL} target="_blank" rel="noreferrer"><I.Github />Source code</a>
                  <a className="btn" href={ISSUES_URL} target="_blank" rel="noreferrer">Report a problem</a>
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
              Build your own EverQuest Legends UI from the game files already on your computer.
            </p>
          </div>
          <div>
            <h4>The app</h4>
            <ul>
              <li><a href="#download">Download</a></li>
              <li><a href={RELEASES_URL} target="_blank" rel="noreferrer">All releases</a></li>
              <li><a href="#start">Getting started</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4>Project</h4>
            <ul>
              <li><a href={REPO_URL} target="_blank" rel="noreferrer">Source code</a></li>
              <li><a href={ISSUES_URL} target="_blank" rel="noreferrer">Report a problem</a></li>
              <li><a href={POLICY_URL} target="_blank" rel="noreferrer">Code signing and privacy policy</a></li>
              <li><a href={LICENSE_URL} target="_blank" rel="noreferrer">MIT license</a></li>
              <li><a href={KOFI_URL} target="_blank" rel="noreferrer">Support on Ko-fi</a></li>
            </ul>
          </div>
          <div className="legal">
            © 2026 Lokisoft. EverQuest and EverQuest Legends are trademarks of Daybreak Game Company LLC. EQL Forge is a fan-made tool and is not
            made, endorsed or supported by Daybreak. It contains no game files: every skin is built on your own computer from your own copy of the
            game.
          </div>
        </div>
      </footer>
    </>
  );
}
