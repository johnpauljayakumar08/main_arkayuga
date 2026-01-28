
// Add React import to fix 'Cannot find namespace React' error
import React from 'react';

export interface BusinessDivision {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  imageUrl: string;
  link: string;
  tags: string[];
}

export interface NavigationLink {
  label: string;
  href: string;
}