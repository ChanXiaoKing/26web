
export interface Major {
  id: string;
  name: string;
  description: string;
  history: string;
  value: string;
  competency: string[];
  image: string;
}

export interface Scenario {
  title: string;
  description: string;
  industry: string;
  image: string;
}

export interface CareerInfo {
  role: string;
  requirement: string;
  salary: string;
  description: string;
}

export type PageType = 'home' | 'major' | 'scenarios' | 'curriculum' | 'career' | 'culture' | 'about';
