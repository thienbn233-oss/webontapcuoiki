import {
  Atom,
  Calculator,
  Dna,
  FlaskConical,
  Globe2,
  Landmark,
  Trophy,
} from 'lucide-react';
import type { SubjectMeta } from '../types/quiz';

interface SubjectIconProps {
  iconName: SubjectMeta['iconName'];
  className?: string;
}

export function SubjectIcon({ iconName, className = 'w-5 h-5' }: SubjectIconProps) {
  switch (iconName) {
    case 'Calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'Atom':
      return <Atom className={className} aria-hidden="true" />;
    case 'FlaskConical':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'Dna':
      return <Dna className={className} aria-hidden="true" />;
    case 'Landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'Globe2':
      return <Globe2 className={className} aria-hidden="true" />;
    case 'Trophy':
      return <Trophy className={className} aria-hidden="true" />;
  }
}
