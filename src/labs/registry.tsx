import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { LabId } from './ids';
import type { SubjectId } from '../data/types';

export interface LabProps {
  preset?: string;
}

export interface LabMeta {
  id: LabId;
  title: string;
  desc: string;
  subject: SubjectId;
  topics: string[];
  Component: LazyExoticComponent<ComponentType<LabProps>>;
}

export const LABS: LabMeta[] = [
  { id: 'logica', title: 'Tablas de verdad', desc: 'Escribe una proposición, genera su tabla, clasifícala y compara equivalencias.', subject: 'algebra', topics: ['alg-1-1', 'alg-1-2', 'alg-1-3'], Component: lazy(() => import('./LogicLab')) },
  { id: 'venn', title: 'Diagramas de Venn', desc: 'Sombrea regiones de operaciones y calcula con elementos reales.', subject: 'algebra', topics: ['alg-2-1', 'alg-2-2', 'alg-2-3'], Component: lazy(() => import('./VennLab')) },
  { id: 'recta', title: 'Recta real e intervalos', desc: 'Construye intervalos, únelos e intersécalos sobre la recta.', subject: 'algebra', topics: ['alg-3-1', 'alg-3-3'], Component: lazy(() => import('./IntervalLab')) },
  { id: 'sucesiones', title: 'Progresiones', desc: 'Aritméticas y geométricas con parámetros, términos y sumas.', subject: 'algebra', topics: ['alg-3-2'], Component: lazy(() => import('./SequenceLab')) },
  { id: 'funciones', title: 'Plano cartesiano', desc: 'Familias de funciones con controles: dominio, rango, raíces, asíntotas, paridad y monotonía.', subject: 'algebra', topics: ['alg-4-1', 'alg-4-3', 'alg-4-5', 'alg-4-6'], Component: lazy(() => import('./FunctionLab')) },
  { id: 'composicion', title: 'Composición e inversa', desc: 'f∘g con dominio correcto e inversas con restricción de dominio.', subject: 'algebra', topics: ['alg-4-2', 'alg-4-4'], Component: lazy(() => import('./CompositionLab')) },
  { id: 'circulo', title: 'Círculo trigonométrico', desc: 'Arrastra el ángulo y mira las seis funciones sincronizadas con sus gráficas.', subject: 'algebra', topics: ['alg-5-1', 'alg-5-2', 'alg-5-3'], Component: lazy(() => import('./UnitCircleLab')) },
  { id: 'triangulos', title: 'Resolver triángulos', desc: 'Rectángulos y oblicuángulos: Pitágoras, seno, coseno y caso ambiguo.', subject: 'algebra', topics: ['alg-5-1', 'alg-5-r'], Component: lazy(() => import('./TriangleLab')) },
  { id: 'identidades', title: 'Identidades', desc: 'Compara dos expresiones en muchos ángulos y en una gráfica.', subject: 'algebra', topics: ['alg-5-i'], Component: lazy(() => import('./IdentityLab')) },
  { id: 'ecuaciones-trig', title: 'Ecuaciones trigonométricas', desc: 'Soluciones en [0, 2π), solución general, inecuaciones e inversas.', subject: 'algebra', topics: ['alg-5-v', 'alg-5-e'], Component: lazy(() => import('./TrigEquationLab')) },
  { id: 'explog', title: 'Exponencial y logaritmo', desc: 'Cambia la base, compara con y = x y resuelve ecuaciones con control de dominio.', subject: 'algebra', topics: ['alg-6-1', 'alg-6-2'], Component: lazy(() => import('./ExpLogLab')) },
  { id: 'atomo', title: 'Átomo y electrones', desc: 'Modelo de capas conceptual, configuración, orbitales y números cuánticos.', subject: 'quimica', topics: ['qui-1-3'], Component: lazy(() => import('./AtomLab')) },
  { id: 'tabla-periodica', title: 'Tabla periódica', desc: 'Los 118 elementos, familias y mapa de electronegatividad.', subject: 'quimica', topics: ['qui-2-1'], Component: lazy(() => import('./PeriodicLab')) },
  { id: 'enlaces', title: 'Enlaces químicos', desc: 'Elige dos elementos: diferencia de electronegatividad y tipo de enlace.', subject: 'quimica', topics: ['qui-2-4'], Component: lazy(() => import('./BondLab')) },
  { id: 'nomenclatura', title: 'Nomenclatura', desc: 'Combina iones: fórmula por neutralidad y nombres sistemático, Stock y tradicional.', subject: 'quimica', topics: ['qui-3-1'], Component: lazy(() => import('./NomenclatureLab')) },
  { id: 'estados', title: 'Estados de la materia', desc: 'Partículas que se mueven con la temperatura y curva de calentamiento.', subject: 'quimica', topics: ['qui-1-1', 'qui-1-2'], Component: lazy(() => import('./StatesLab')) },
  { id: 'balanceo', title: 'Balanceo de ecuaciones', desc: 'Método algebraico paso a paso, comprobación de átomos y masas.', subject: 'quimica', topics: ['qui-4-1', 'qui-4-2'], Component: lazy(() => import('./BalanceLab')) },
  { id: 'estequiometria', title: 'Mol y estequiometría', desc: 'Masa molar, gramos ↔ moles ↔ gramos y reactivo limitante.', subject: 'quimica', topics: ['qui-1-4', 'qui-4-3'], Component: lazy(() => import('./StoichLab')) },
  { id: 'gases', title: 'Leyes de los gases', desc: 'Pistón con partículas, PV = nRT y ley combinada con unidades.', subject: 'quimica', topics: ['qui-3-2'], Component: lazy(() => import('./GasLab')) }
];

export const LAB_BY_ID: Record<string, LabMeta> = Object.fromEntries(LABS.map((l) => [l.id, l]));
