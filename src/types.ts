export interface Property {
  id: string;
  title: string;
  titleFr?: string;
  location: string;
  locationFr?: string;
  price: string;
  imageUrl: string;
  description: string;
  descriptionFr?: string;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  highlights: string[];
  highlightsFr?: string[];
  investorYield?: string;
  investorYieldFr?: string;
  category: 'Off-Market' | 'Penthouses' | 'Private Island' | 'Architectural';
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyId?: string;
  propertyTitle?: string;
  budget: string;
  locationPreference: string;
  message: string;
  timestamp: string;
  status: 'Pending Assignment' | 'Liaison Assigned' | 'VIP Review';
  referenceCode: string;
}

export interface TeamMember {
  name: string;
  role: string;
  roleFr?: string;
  imageUrl: string;
  bio: string;
  bioFr?: string;
}
