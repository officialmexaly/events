export type CanvasScreen = {
  name: string;
  route: string;
  position: { x: number; y: number };
  state?: Record<string, unknown>;
};

export type CanvasSection = {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type CanvasLayer = {
  kind: string;
  id: string;
  children?: Array<{ kind: string; id: string }>;
};

export type CanvasManifest = {
  screens: Record<string, CanvasScreen>;
  sections: Record<string, CanvasSection>;
  layers: CanvasLayer[];
};

export const manifest: CanvasManifest = {
  screens: {
    scr_d4hhvu: { name: "Home", route: "/", position: { x: 160, y: 220 } },
    scr_w31qwl: { name: "Select tickets", route: "/events/lagos-creative-week", position: { x: 1560, y: 220 } },
    scr_0po3bw: { name: "My tickets", route: "/profile", position: { x: 160, y: 2200 } },
    scr_ka5ots: { name: "Organizer dashboard", route: "/admin", position: { x: 160, y: 4180 } },
    scr_xdms0g: { name: "Browse events", route: "/events", position: { x: 2960, y: 220 } },
    scr_dv7uvd: { name: "Event gallery", route: "/gallery", position: { x: 4360, y: 220 } },
    scr_edd22t: { name: "About Gatherly", route: "/about", position: { x: 160, y: 6160 } },
    scr_x7w5o2: { name: "Contact", route: "/contact", position: { x: 1560, y: 6160 } },
    scr_jkxti0: { name: "Admin events", route: "/admin/events", position: { x: 1560, y: 4180 } },
    scr_fbpura: { name: "Edit event", route: "/admin/events/lagos-creative-week", position: { x: 2960, y: 4180 } }
  },
  sections: {
    sec_qxfq0h: { name: "Event discovery & booking", x: 0, y: 0, width: 5720, height: 1180 },
    sec_kwuhmx: { name: "User profile", x: 0, y: 1980, width: 1520, height: 1180 },
    sec_o4ca63: { name: "Organizer dashboard", x: 0, y: 3960, width: 4320, height: 1180 },
    sec_qulcvp: { name: "Information & support", x: 0, y: 5940, width: 2920, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_qxfq0h", children: [
    { kind: "screen", id: "scr_d4hhvu" },
    { kind: "screen", id: "scr_w31qwl" },
    { kind: "screen", id: "scr_xdms0g" },
    { kind: "screen", id: "scr_dv7uvd" }]
  },
  { kind: "section", id: "sec_kwuhmx", children: [
    { kind: "screen", id: "scr_0po3bw" }]
  },
  { kind: "section", id: "sec_o4ca63", children: [
    { kind: "screen", id: "scr_ka5ots" },
    { kind: "screen", id: "scr_jkxti0" },
    { kind: "screen", id: "scr_fbpura" }]
  },
  { kind: "section", id: "sec_qulcvp", children: [
    { kind: "screen", id: "scr_edd22t" },
    { kind: "screen", id: "scr_x7w5o2" }]
  }]

};
