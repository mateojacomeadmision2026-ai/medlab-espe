export const LAB_IDS = [
  'logica',
  'venn',
  'recta',
  'sucesiones',
  'funciones',
  'composicion',
  'circulo',
  'triangulos',
  'identidades',
  'ecuaciones-trig',
  'explog',
  'atomo',
  'tabla-periodica',
  'enlaces',
  'nomenclatura',
  'estados',
  'balanceo',
  'estequiometria',
  'gases'
] as const;

export type LabId = (typeof LAB_IDS)[number];
