import {
  CodeforcesIcon,
  GitHubIcon,
  HashnodeIcon,
  LeetCodeIcon,
  LinkedInIcon,
  MailIcon,
  TelegramIcon,
  WhatsAppIcon,
  XIcon,
} from './Icons';

interface SocialIconProps {
  name: string;
  size?: number;
  className?: string;
}

export function SocialIcon({ name, size = 16, className }: SocialIconProps) {
  switch (name) {
    case 'X / Twitter':
      return <XIcon size={size} className={className} />;
    case 'LinkedIn':
      return <LinkedInIcon size={size} className={className} />;
    case 'Telegram':
      return <TelegramIcon size={size} className={className} />;
    case 'WhatsApp':
      return <WhatsAppIcon size={size} className={className} />;
    case 'GitHub':
      return <GitHubIcon size={size} className={className} />;
    case 'LeetCode':
      return <LeetCodeIcon size={size} className={className} />;
    case 'CodeForces':
      return <CodeforcesIcon size={size} className={className} />;
    case 'HashNode':
      return <HashnodeIcon size={size} className={className} />;
    case 'Mail':
    default:
      return <MailIcon size={size} className={className} />;
  }
}
