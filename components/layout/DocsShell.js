import Link from "next/link";
import Image from "next/image";

export default function DocsShell({ children }) {
  return (
    <div className="docs-site">
      <header className="docs-topbar">
        <div className="docs-topbar__inner">
          <Link href="/" className="docs-brand">
                     <Image
            src="/bcera-logo.png"
            alt="BC ERA"
            width={129}
            height={62}
            priority
          />
          </Link>

        </div>
      </header>

      {children}

    </div>
  );
}