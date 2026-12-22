import {
    Archive,
    ArchiveRestore,
    ArrowRight,
    CheckCircle2,
    Circle,
    CircleCheck,
    CircleX,
    CreditCard,
    Download,
    ExternalLink,
    Eye,
    FilePenLine,
    LayoutGrid,
    Mail,
    MailOpen,
    Pencil,
    RefreshCw,
    RotateCcw,
    Trash,
    Trash2,
} from 'lucide-react';
import type { IconComponent, IconInput, IconResolver } from './types';

// Normalize aliases such as RotateCcw and rotate-ccw without bundling every Lucide export.
const icons = new Map(
    Object.entries({
        Archive,
        ArchiveRestore,
        ArrowRight,
        CheckCircle2,
        Circle,
        CircleCheck,
        CircleX,
        CreditCard,
        Download,
        ExternalLink,
        Eye,
        FilePenLine,
        LayoutGrid,
        Mail,
        MailOpen,
        Pencil,
        RefreshCw,
        RotateCcw,
        Trash,
        Trash2,
    }).map(([name, icon]) => [name.toLowerCase(), icon]),
);
let customIconResolver: IconResolver | null = null;

export const setIconResolver = (resolver: IconResolver | null): void => {
    customIconResolver = resolver;
};

export const resolveIcon = (iconName: IconInput, context?: unknown): IconComponent => {
    if (typeof iconName !== 'string') return iconName ?? Circle;
    return customIconResolver?.(iconName, context) ?? icons.get(iconName.replace(/[-_\s]/g, '').toLowerCase()) ?? Circle;
};
