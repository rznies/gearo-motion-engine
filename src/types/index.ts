export interface GearoProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  specs: Record<string, string>;
  image: string;
  verifiedVendor: string;
  location: string;
  gstIncluded: boolean;
  warranty: string;
}

export interface SceneProps {
  currentFrame?: number;
  fps?: number;
  durationInFrames?: number;
}

export interface CursorWaypoint {
  x: number;
  y: number;
  frame: number;
  click?: boolean;
}
