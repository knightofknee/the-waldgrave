import { useEffect, useState } from "react";
import Head from "next/head";

// A BeKin profile link: /bekin/u/USERNAME. When the app IS installed, iOS Universal Links /
// Android App Links open the profile in BeKin and this page never loads. Reaching it means the
// visitor (probably) doesn't have the app, so the page shows the profile and its recent posts, if
// the profile is public, and offers the app.
// Only public profiles and their public posts come back from the server (publicProfile in the
// bekin8 repo, functions/src/publicPages.ts). Anything else gets the same "only visible in the
// app" page, whether it is private or does not exist.
// The page is rendered on the server so the link unfurls with the person's name.
const FN = "https://us-central1-waldgrave-profiles.cloudfunctions.net";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.waldgrave.bekin";
const APP_STORE_URL = "https://apps.apple.com/app/id6746952014";
const SITE = "https://www.waldgrave.com";

export async function getServerSideProps({ params, res }) {
  const username = String(params.username || "").trim().toLowerCase();
  const valid = !!username && username.length <= 40;
  let data = null;
  if (valid) {
    try {
      const ctrl = new AbortController();
      // 8s, like the invite page: a link preview is fetched once and cached by the messaging app.
      const t = setTimeout(() => ctrl.abort(), 8000);
      const r = await fetch(`${FN}/publicProfile?username=${encodeURIComponent(username)}`, { signal: ctrl.signal });
      clearTimeout(t);
      if (r.ok) data = await r.json();
    } catch {
      // Falls through to the "only visible in the app" page.
    }
  }
  const found = !!(data && data.ok && data.profile);
  if (!found) res.statusCode = 404;
  return {
    props: {
      username: valid ? username : "",
      profile: found ? data.profile : null,
      posts: found && Array.isArray(data.posts) ? data.posts : [],
    },
  };
}

const oneLine = (s, max) => {
  const t = String(s || "").replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1)}…` : t;
};
// Fixed locale and time zone so the server and the browser render the same text.
const dateOf = (ms) =>
  ms ? new Date(ms).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) : "";

export default function BekinProfile({ username, profile, posts }) {
  const [platform, setPlatform] = useState("other");
  useEffect(() => {
    const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
    setPlatform(/iPhone|iPad|iPod/i.test(ua) ? "ios" : /Android/i.test(ua) ? "android" : "other");
  }, []);

  // What the link says when it unfurls in a message thread.
  const title = profile ? `${profile.displayName} on BeKin` : "BeKin";
  const description = profile ? oneLine(profile.bio, 200) || `@${profile.username}` : "This is only visible in the BeKin app.";
  const slug = encodeURIComponent(username);
  const url = `${SITE}/bekin/u/${slug}`;

  return (
    <div className="page">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content={profile ? "profile" : "website"} />
        <meta property="og:site_name" content="BeKin" />
        <meta property="og:image" content={`${SITE}/bekin/og-beacon.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="robots" content="noindex" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="wrap">
        <div className="brand">
          <img src="/bekin/icon.png" alt="" width="40" height="40" />
          <span>BeKin</span>
        </div>

        {profile ? (
          <>
            <div className="hero">
              <span className="avatar" style={{ background: profile.color }}>
                {(profile.displayName[0] || "?").toUpperCase()}
              </span>
              <h1>{profile.displayName}</h1>
              <div className="handle">@{profile.username}</div>
              {profile.bio ? <p className="bio">{profile.bio}</p> : null}
            </div>

            <h2>Posts</h2>
            {posts.length === 0 ? <p className="empty">No posts yet.</p> : null}
            {posts.map((p) => (
              <a key={p.id} className="card" href={`/bekin/p/${p.id}`}>
                {p.title ? <div className="title">{p.title}</div> : null}
                {p.link ? <div className="link">{p.link.replace(/^https?:\/\//i, "")}</div> : null}
                <p className="msg">{p.content}</p>
                <div className="at">{dateOf(p.at)}</div>
              </a>
            ))}
          </>
        ) : (
          <>
            <h1>This is only visible in the BeKin app</h1>
            <p className="lead">On BeKin you light the beacon when you&apos;re down to hang.</p>
          </>
        )}

        <div className="cta">
          {platform !== "android" && (
            <a className="btn store" href={APP_STORE_URL}>
              Download on the App Store
            </a>
          )}
          {platform !== "ios" && (
            <a className="btn store" href={PLAY_STORE_URL}>
              Get it on Google Play
            </a>
          )}
          {/* Straight to this profile in the web app (it keeps the link across sign-in), not its Home. */}
          <a className="btn ghost" href={username ? `/bekin/app/bekin/u/${encodeURIComponent(username)}` : "/bekin/app"}>
            Or use BeKin in your browser
          </a>
          {username && platform !== "other" ? (
            <a className="quiet" href={`bekin8://bekin/u/${slug}`}>
              Already have BeKin? Open the app
            </a>
          ) : null}
        </div>

        <footer className="footer">
          <a href="/bekin">What is BeKin?</a>
          <span className="divider">|</span>
          <a href="/bekinPrivacy">Privacy Policy</a>
          <span className="credit">A Waldgrave Production</span>
        </footer>
      </div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: radial-gradient(1200px 500px at 50% -10%, #3b1d0a 0%, #0f1117 55%);
          color: #f3f4f6;
          font-family: "Avenir", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
        }
        .wrap {
          max-width: 520px;
          margin: 0 auto;
          padding: 28px 20px 48px;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 800;
          font-size: 18px;
          margin-bottom: 22px;
        }
        .brand img {
          border-radius: 10px;
        }
        .hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 8px;
        }
        .avatar {
          width: 72px;
          height: 72px;
          border-radius: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 32px;
          color: #fff;
          margin-bottom: 12px;
        }
        h1 {
          font-size: 26px;
          line-height: 1.2;
          margin: 0 0 4px;
          overflow-wrap: anywhere;
        }
        h2 {
          font-size: 20px;
          margin: 24px 0 10px;
        }
        .handle {
          color: #94a3b8;
          font-size: 15px;
        }
        .bio {
          color: #cbd5e1;
          font-size: 16px;
          line-height: 1.5;
          margin: 12px 0 0;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }
        .lead {
          color: #cbd5e1;
          font-size: 16px;
          line-height: 1.5;
          margin: 12px 0 18px;
        }
        .empty {
          color: #94a3b8;
          font-size: 14px;
          margin: 0 0 14px;
        }
        .card {
          display: block;
          color: inherit;
          text-decoration: none;
          background: rgba(26, 29, 39, 0.92);
          border: 1px solid rgba(253, 186, 116, 0.35);
          border-radius: 18px;
          padding: 16px 18px;
          margin-bottom: 12px;
        }
        .title {
          font-size: 18px;
          font-weight: 800;
          line-height: 1.3;
          margin-bottom: 6px;
          overflow-wrap: anywhere;
        }
        .link {
          color: #93c5fd;
          font-size: 14px;
          margin-bottom: 6px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .msg {
          font-size: 16px;
          line-height: 1.45;
          margin: 0;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
          display: -webkit-box;
          -webkit-line-clamp: 8;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .at {
          color: #94a3b8;
          font-size: 13px;
          margin-top: 10px;
        }
        .btn {
          display: inline-block;
          border: 0;
          border-radius: 12px;
          padding: 12px 18px;
          font-size: 16px;
          font-weight: 800;
          font-family: inherit;
          text-decoration: none;
          text-align: center;
          cursor: pointer;
          background: #2f6fed;
          color: #fff;
        }
        .cta {
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: stretch;
          margin-top: 22px;
        }
        .store {
          padding: 15px 18px;
          font-size: 17px;
        }
        .ghost {
          background: transparent;
          color: #93c5fd;
          border: 1px solid #334155;
        }
        .quiet {
          color: #94a3b8;
          font-size: 14px;
          text-decoration: underline;
          text-align: center;
          padding: 6px;
        }
        .footer {
          margin-top: 36px;
          color: #64748b;
          font-size: 13px;
          text-align: center;
        }
        .footer a {
          color: #94a3b8;
        }
        .divider {
          margin: 0 8px;
        }
        .credit {
          display: block;
          margin-top: 8px;
        }
      `}</style>
    </div>
  );
}
