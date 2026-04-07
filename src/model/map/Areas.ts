
export type PoIType = {
  x: number;
  y: number;
  icon: any;
  displayName?: string;
  displayImage?: string;
  displayImage64p?: string;
  mapsTarget?: string;
  stars: number;
  ratingCount?: string;
  type: string;
  price?: string;
  overview?: string;
  hours?: string;
  phone?: string;
};
export type TrailType = {
  x: number;
  y: number;
  w: number;
  h: number;
  svg: any;
  displayName?: string;
  displayColor?: string;
  lengthInM?: number;
  facilities?: number[];
};

export type AreaType = {
  x: number;
  y: number;
  w: number;
  h: number;
  svg: any;
  zoomMult?: number;
  displayName?: string;
  displayImage?: string;
  displayImage64p?: string;
  pointsOfInterest?: PoIType[];
  trails?: TrailType[];
};
export type AreasType = Record<string, AreaType>;
