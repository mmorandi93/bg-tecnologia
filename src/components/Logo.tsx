type Props = { light?: boolean };

export default function Logo({ light = false }: Props) {
  return (
    <a href="#inicio" className={`logo${light ? " logo--light" : ""}`} aria-label="BG Tecnologia, voltar ao início">
      <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="currentColor" opacity="0.12" />
        <path d="M9 22c0-8 5.5-13 14-13 0 8.5-5.5 14-13 14-.6 0-1-.4-1-1z" fill="currentColor" />
        <path d="M11.5 21c3-3.5 6-6 9.5-8.5" stroke="var(--logo-vein)" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </svg>
      <span className="logo__text">
        BG <strong>Tecnologia</strong>
      </span>
    </a>
  );
}
