// MyPro CRM logo: "Pipeline Roof" (approved by Jeff, Nov 30 2026, in the MyPro-CRM app repo).
// Three stacked rooflines (roofing layers / pipeline stages) over the MyPro check.
// Same artwork as packages/ui/src/components/Logo.tsx in MyPro-CRM.

export const CRM_COLORS = {
  navy: '#265C9B',
  blue: '#468CDC',
  sky: '#8DB8E8',
  green: '#98C44E',
  button: '#2F73C2',
  buttonHover: '#265C9B',
} as const;

interface MyProCRMLogoProps {
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  /** `dark` on navy backgrounds: "My" turns white and "CRM" light blue. */
  theme?: 'light' | 'dark';
  className?: string;
}

/** On dark backgrounds the navy roofline turns white so it stays visible. */
export function MyProCRMMark({ className = '', onDark = false }: { className?: string; onDark?: boolean }) {
  const top = onDark ? '#FFFFFF' : CRM_COLORS.navy;
  return (
    <svg viewBox="20 26 346 286" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill={top} d="M100 47h33v60h-33z" />
      <path fill={top} d="M26 158 194 32 279 95.75 251 116.75 194 74 54 179 z" />
      <path fill={CRM_COLORS.blue} d="M26 204.5 194 78.5 279 142.25 251 163.25 194 120.5 54 225.5 z" />
      <path fill={CRM_COLORS.sky} d="M26 251 194 125 279 188.75 251 209.75 194 167 54 272 z" />
      <path fill={CRM_COLORS.green} d="M107 241 134.5 220.4 194 265 332.7 161 360 181.5 194 306 z" />
    </svg>
  );
}

export default function MyProCRMLogo({ showText = true, size = 'md', theme = 'light', className = '' }: MyProCRMLogoProps) {
  const mark = { sm: 'h-7 w-auto', md: 'h-10 w-auto', lg: 'h-16 w-auto' }[size];
  const text = { sm: 'text-sm', md: 'text-xl', lg: 'text-3xl' }[size];
  const dark = theme === 'dark';
  return (
    <div className={`flex items-center gap-2.5 ${className}`} role="img" aria-label="MyPro CRM">
      <MyProCRMMark className={`${mark} flex-shrink-0`} onDark={dark} />
      {showText && (
        <span aria-hidden="true" className={`${text} select-none whitespace-nowrap font-extrabold tracking-tight leading-none`}>
          <span style={{ color: dark ? '#FFFFFF' : CRM_COLORS.blue }}>My</span>
          <span style={{ color: CRM_COLORS.green }}>Pro</span>{' '}
          <span style={{ color: dark ? CRM_COLORS.sky : CRM_COLORS.navy }}>CRM</span>
        </span>
      )}
    </div>
  );
}
