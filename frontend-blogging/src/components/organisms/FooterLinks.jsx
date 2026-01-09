import bgMap from "../../constants/backgroundColors";

export default function FooterLinks({ bgColor }) {
  const links = [
    "Help",
    "Status",
    "About",
    "Careers",
    "Press",
    "Blog",
    "Privacy",
    "Rules",
    "Terms",
    "Text to speech",
  ];

  return (
    <footer className={`w-full py-6 ${bgMap[bgColor]}`}>
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-gray-500">
          {links.map((link) => (
            <button key={link} className="hover:text-gray-700 transition">
              {link}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
