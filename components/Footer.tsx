import type { Dictionary } from "@/app/[lang]/dictionaries";

export default function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-border py-7 text-center text-xs text-muted">
      {dict.footer.text}
    </footer>
  );
}
