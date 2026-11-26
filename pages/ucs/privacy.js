import Head from 'next/head'
import Link from 'next/link'
import HomeButton from '../../components/HomeButton'

// Kept word for word in step with src/app/privacy.tsx in the Universal
// Complaint System repo (the in-app copy). Change both together.
const UPDATED = "November 25, 2026"
const SECTIONS = [
  {
    heading: "Who we are",
    body: [
      "The Universal Complaint System (UCS) is an independent public record of what is wrong or could be better, about any organization, product, or thing. It is built and run by The Waldgrave. No organization that people complain about owns or controls it.",
      "This policy explains what we collect, who can see it, and what you can do about it.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "An account identifier. The first time you open UCS we create an anonymous account so you can complain without signing up. It is not linked to your name, phone number, or device identifier. If you later sign in to an account you already have, what you did while signed out (complaints, support, votes) moves into that account and the anonymous one is deleted.",
      "Your email address, only if you sign in. You can sign in with an email and password (we keep a hash of the password) or with Google or Apple, which tell us your email address and nothing else; Apple lets you hide your real address. We use the email to sign you in, to let organizations reply to private complaints you send them, and to verify you if you respond for an organization. We never show it publicly.",
      "A display name we assign at random (for example \"Steady Heron\"). It is the only name shown next to anything you post. You can swap it for another random one, never one you type.",
      "What you submit: the text of each complaint, any details you add to it later, any photos you attach, whether you sent it publicly or privately, how it was filed (the issues, organizations and topics), and, for private complaints, the conversation that follows.",
      "Your support, \"Best rant\" and \"Easy peasy\" votes, fix confirmations and how you rated a proposed fix. We store which issues you supported, which complaints you voted for and what you said about each fix so we can notify you and so you can withdraw; only the totals are public. A fix you propose for an issue is public, under your display name.",
      "Notifications we send you inside the app, and, if you turn on phone notifications, your phone's push token (an address Apple or Google uses to deliver them, through Expo's push service).",
      "When you agreed to the terms of use.",
      "Reports you send: what you reported and why. Authors you chose to hide (their complaints are folded shut for you); that list is yours alone.",
      "Messages you write to us (Settings > Write to us): the message, which kind of message it is, your phone type and app version, and the email you leave for an answer, if any. Only the people who run UCS read them.",
      "Complaints you write while complaint checking is paused for the day are saved until they can be checked, then deleted after a week if you don't post them.",
      "To stop abuse, a one-way hash of your network address with the times of your recent actions. We never store the address itself, and only recent times are kept.",
      "If you respond for an organization: your work email, the organization, and the result of checking your email domain against the organization's website.",
      "Photos are resized and their location data and other metadata are removed on your device before they are uploaded.",
    ],
  },
  {
    heading: "What is public",
    body: [
      "Public complaints: their text, the photos that pass our checks, your display name, and the issues they raised, with what each complaint said about each issue. Before a public complaint is posted we offer to remove personal details such as order numbers, phone numbers, and private people's full names (a staff member's first name stays); that is on by default.",
      "Counts: how many people support each issue, how many issues each organization and topic has, and how organizations have responded.",
      "Never public: your email, which issues you supported, your fix confirmations, your reports, who you hid, and anything about private complaints except as described below.",
      "Some complaints come from public government records (the Consumer Financial Protection Bureau and NHTSA complaint databases). They are labelled with their source and link to it, and contain only what the agency already published.",
    ],
  },
  {
    heading: "Private complaints",
    body: [
      "A private complaint goes to one organization. Only you and that organization's verified responders can read it and its conversation, and they see your display name and email so they can reach you. Private complaints need a verified email for that reason.",
      "Because a private complaint is a support conversation, details the organization needs, such as order numbers, stay in it. Payment card numbers and security codes, bank account numbers, government ID numbers, passwords and one-time codes are removed from everything you send, public or private.",
      "What a private complaint is about is counted for that organization, so it can see how many people raised each issue. Those counts are not public. An organization may choose to publish its private counts; the words of private complaints are never published.",
      "If someone writes publicly about something that has also been raised privately, they may be told that it was raised privately. They are never told by whom, how many times, or what was said.",
      "If the organization has not joined UCS, your private complaint is held until it does.",
    ],
  },
  {
    heading: "AI processing",
    body: [
      "When you check a complaint before sending it, and again whenever you add a detail to one you posted, its text and photos are sent to Anthropic (Claude) to find the issues it raises and what it says about each, match them to what others have said, suggest how to file it, spot personal data, list what might be missing (shown only to you, as suggestions), and rate its tone and how heated its language is (a spice level of one to five peppers; five, name-calling at people, is sent back with suggested rewrites; a rant also gets a score for how good a read it is, which sorts \"Best rants\"). Complaint and issue text is also sent to Google (Vertex AI) to compute the search vectors that make matching work across languages. A public complaint's vector is kept, out of public view, so search can find it by meaning; it is deleted with the complaint. Photos are also checked by Google Cloud Vision (SafeSearch) for sexual or violent content before anyone else can see them. Both process it on our behalf under their commercial API terms, under which API data is not used to train their models by default.",
      "Nothing is sent to the public record or to an organization until you have seen how it will be filed and confirmed it.",
    ],
  },
  {
    heading: "Service providers",
    body: [
      "UCS runs on Google Firebase (authentication, database, file storage and server functions) in the United States. Anthropic and Google process complaint text as described above. We do not sell your data or share it with advertisers, and UCS has no ads.",
    ],
  },
  {
    heading: "Organizations",
    body: [
      "People who respond for an organization must prove a verified email at its domain. They can read public complaints, private complaints sent to their organization, and their organization's private counts. They can respond and set statuses. They can never edit or remove what anyone wrote.",
    ],
  },
  {
    heading: "How long we keep things",
    body: [
      "Complaints and their counts stay on the record while your account exists. Drafts you check but never send are deleted within a day (a week for complaints saved while checking was paused). Content removed for breaking the rules is hidden from everyone and listed in the public removal log. Reports are kept so we can act on repeat abuse.",
      "If you report something, the people who run UCS see the reported item (for a private conversation, the reported message or complaint) so we can act on it. Organizations never see who reported what.",
    ],
  },
  {
    heading: "Deleting your account",
    body: [
      "You can delete any one of your public complaints from the complaint itself: it is erased, with its photos, its votes and what it said about each issue, and the support it gave is withdrawn. An issue only that complaint raised is erased with it; an issue other people share stays without it. Editing one changes it in place: the earlier wording is replaced and not kept, and its votes, support and photos stay with it. Delete your account at any time from Me > Settings > Delete account. When you do: your private complaints, their conversations and photos are deleted; your public complaints are erased the same way (one that was removed for breaking the rules stays in the removal record without its words or your name); every support, \"Best rant\" or \"Easy peasy\" vote, fix confirmation and fix rating you gave is withdrawn and the counts drop; fixes you proposed are deleted; your organization access, requests, queued complaints, hidden-author list, notifications, phone tokens and sign-in are deleted; reports you sent stay without your account attached; messages you wrote to us are deleted. An organization's private counts keep the anonymous number, which contains none of your words.",
    ],
  },
  {
    heading: "Children",
    body: [
      "UCS is not directed to children under 13, and we do not knowingly collect personal data from them. If you believe a child has given us personal data, contact us and we will delete it.",
    ],
  },
  {
    heading: "Your choices and rights",
    body: [
      "You can choose public or private for every complaint, remove personal details before posting, withdraw any support or vote, and delete your account. To ask for a copy of your data or a correction, contact us.",
    ],
  },
  {
    heading: "Changes",
    body: [
      "If this policy changes, we will update it here and change the date above.",
    ],
  },
  {
    heading: "Contact",
    body: [
      "bricarlis@gmail.com",
    ],
  },
]

export default function UcsPrivacy() {
  return (
    <div className="container">
      <Head>
        <title>Privacy Policy · Universal Complaint System</title>
        <meta name="description" content="What the Universal Complaint System collects, who can see it, and what you can do about it." />
      </Head>
      <HomeButton />
      <h1>Privacy Policy</h1>
      <p className="subtitle">Universal Complaint System</p>
      <p className="updated">Last updated: {UPDATED}</p>

      <div className="content">
        {SECTIONS.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
      </div>

      <footer className="footer">
        <Link href="/ucs">Universal Complaint System</Link>
        <span className="divider">|</span>
        <Link href="/ucs/terms">Terms of Use</Link>
      </footer>

      <style jsx>{`
        .container {
          font-family: 'Avenir', Helvetica, Arial, sans-serif;
          max-width: 700px;
          margin: 0 auto;
          padding: 2em;
          color: #2c3e50;
        }
        h1 {
          text-align: center;
          font-weight: normal;
          margin-bottom: 0.1em;
        }
        .subtitle {
          text-align: center;
          color: #2346D8;
          font-size: 1.1em;
          margin-bottom: 0.25em;
        }
        .updated {
          text-align: center;
          color: #999;
          font-size: 0.85em;
          margin-bottom: 2em;
        }
        .content h2 {
          font-size: 1.15em;
          margin-top: 1.5em;
          color: #2c3e50;
        }
        .content p {
          line-height: 1.6;
          text-align: left;
        }
        .footer {
          margin-top: 3em;
          padding-top: 1.5em;
          border-top: 1px solid #eee;
          text-align: center;
          font-size: 0.9em;
        }
        .divider {
          margin: 0 0.75em;
          color: #ccc;
        }
      `}</style>
    </div>
  )
}
