export interface GnbMenu {
  id: string;
  name: string;
  path?: string;
}

export interface HeaderSite {
  id: string;
  name: string;
}

export interface HeaderNotification {
  id: string;
  category: string;
  message: string;
  /** 표시용 일시 (예: 2024-05-20 12:34) */
  createdAt: string;
}

export interface HelpItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface HeaderUser {
  name: string;
  company: string;
  avatar?: string;
}
