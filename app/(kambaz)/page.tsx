// Project landing page. Place at: app/(kambaz)/page.tsx (replaces the redirect to sign-in)
// Shows the team, course sections, and repository links, as the final project requires.
import Link from "next/link";

const team = [
  { name: "Ruchira Ravindra Karle", section: "CS 5610-02 · Web Development · Fall 2026", github: "ruchirakarle" },
  { name: "Ansh Sumeet Sarin", section: "CS 5610-02 · Web Development · Fall 2026", github: "anshsarin13" },
  { name: "Sudaiv Shailesh Shetty", section: "CS 5610-02 · Web Development · Fall 2026", github: "SS0739800" },
];

const links = [
  { label: "Client repository (Next.js)", href: "https://github.com/SS0739800/kambaz-quizzes-client" },
  { label: "Server repository (Node/Express)", href: "https://github.com/SS0739800/kambaz-quizzes-server" },
  { label: "Design and user document", href: "https://github.com/SS0739800/kambaz-quizzes-client/blob/main/DESIGN.md" },
  { label: "Live app (Vercel)", href: "https://kambaz-quizzes-client-xi.vercel.app" },
  { label: "API server (Render)", href: "https://kambaz-quizzes-server-zxtu.onrender.com/lab6/status" },
];

export default function LandingPage() {
  return (
    <div id="wd-landing" className="p-6 max-w-3xl">
      <p className="text-sm text-gray-600">CS 5610-02 · Web Development · Fall 2026 · Final Project</p>
      <h1 className="text-3xl font-semibold mt-1 mb-2">Kambaz Quizzes</h1>
      <p className="mb-6 text-gray-700">
        Kambaz Quizzes adds a Quizzes section to the Kambaz learning management system. Faculty can
        create, edit, preview, and publish quizzes with multiple choice, true/false, and fill in the
        blank questions. Students can take quizzes, get graded automatically, and review their last
        attempt.
      </p>

      <Link
        href="/account/signin"
        id="wd-enter-kambaz"
        className="inline-block bg-red-600 text-white px-5 py-2 rounded mb-8"
      >
        Enter Kambaz
      </Link>

      <h2 className="text-xl font-semibold mb-3">Team</h2>
      <ul className="border rounded divide-y mb-8">
        {team.map((member) => (
          <li key={member.github} className="p-3 flex flex-wrap justify-between gap-2">
            <div>
              <div className="font-semibold">{member.name}</div>
              <div className="text-sm text-gray-600">{member.section}</div>
            </div>
            <a
              href={`https://github.com/${member.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 self-center"
            >
              @{member.github}
            </a>
          </li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mb-3">Links</h2>
      <ul className="list-disc pl-6 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-red-600">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}