export type Language = 'EN' | 'PL';

export interface Attraction {
  name: {
    EN: string;
    PL: string;
  };
  description: {
    EN: string;
    PL: string;
  };
}

export interface Destination {
  id: string;
  name: {
    EN: string;
    PL: string;
  };
  price: number;
  duration: {
    EN: string;
    PL: string;
  };
  imageUrl: string;
  description: {
    EN: string;
    PL: string;
  };
  attractions: Attraction[];
  budgetTips: {
    EN: string[];
    PL: string[];
  };
}

export interface TrustBadge {
  id: string;
  iconName: string; // Lucide icon name
  title: {
    EN: string;
    PL: string;
  };
  description: {
    EN: string;
    PL: string;
  };
}

export interface BenefitItem {
  iconName: string;
  title: {
    EN: string;
    PL: string;
  };
  subtitle: {
    EN: string;
    PL: string;
  };
}
