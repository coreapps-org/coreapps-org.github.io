/** Estado real de cada aplicación. «estable»: validada, con la publicación en preparación. «disponible»: con código público y una versión que se puede instalar. */
export type Status = 'disponible' | 'estable' | 'planeada';

export interface App {
  id: string; name: string; area: string; url: string; color: string;
  status: Status;
  version?: string;
  lead: string;
  problem: string;
  audience: string;
  /** Lo que la distingue. Sólo de lo que ya funciona. */
  difference?: string;
  /** Lo que se piensa cubrir, en las planeadas. */
  scope?: string;
  platforms?: string;
  /** Direcciones públicas. Sin valor, el sitio dice que aún no se publica. */
  code?: string;
  docs?: string;
  shot?: string;
}

export const all: App[] = [
  {
    id: 'nominacore', name: 'NominaCore', area: 'Nómina', url: '/nomina/', color: '#1249d1',
    status: 'estable', version: '0.108',
    lead: 'Calcula, timbra y explica la nómina de una empresa mexicana.',
    problem: 'Calcular la nómina en hojas de Excel que sólo entiende quien las hizo, o en un programa que da el importe sin decir de dónde salió.',
    audience: 'Empresas con trabajadores, noministas y despachos que llevan la nómina de varios clientes.',
    difference: 'Cada percepción y cada deducción es una fórmula en español que se puede leer, cambiar y auditar.',
    platforms: 'Windows, macOS y Linux, o servidor para varios usuarios',
    shot: 'Nómina del periodo en NominaCore, con empleados ficticios.',
  },
  {
    id: 'contacore', name: 'ContaCore', area: 'Contabilidad', url: '/contabilidad/', color: '#113b2f',
    status: 'estable', version: '0.17',
    lead: 'Lleva la contabilidad del mes, de los CFDI a la declaración.',
    problem: 'Llegar a la fecha de la declaración sin saber qué facturas, movimientos del banco o pólizas faltan por registrar.',
    audience: 'Contadores, despachos y empresas que llevan su propia contabilidad.',
    difference: 'Muestra los pendientes para cerrar el mes, y cada uno lleva a la pantalla donde se resuelve.',
    platforms: 'Windows y Linux, o desde el navegador',
    shot: 'Inicio de ContaCore, con una empresa de ejemplo.',
  },
  {
    id: 'inventariocore', name: 'InventarioCore', area: 'Control de almacén', url: '/inventario/', color: '#6031a5',
    status: 'planeada',
    lead: 'Para saber qué hay, dónde está y qué se movió.',
    problem: 'Llevar las existencias en una libreta o en Excel, y descubrir los faltantes hasta el conteo.',
    audience: 'Negocios que compran, guardan o surten mercancía, con uno o varios almacenes.',
    scope: 'Existencias, entradas, salidas y conteos, en uno o varios almacenes.',
  },
  {
    id: 'comercialcore', name: 'ComercialCore', area: 'Comercial', url: '/comercial/', color: '#02636d',
    status: 'planeada',
    lead: 'Para vender, facturar y dar seguimiento a lo que falta por cobrar.',
    problem: 'Tener los clientes en un lugar, las facturas en otro y la cobranza en la memoria de alguien.',
    audience: 'Negocios que facturan a sus clientes y venden a crédito.',
    scope: 'Clientes, productos, facturas, recibos de pago y cobranza.',
  },
  {
    id: 'poscore', name: 'POSCore', area: 'Punto de venta', url: '/punto-de-venta/', color: '#953e1f',
    status: 'planeada',
    lead: 'Para cobrar en el mostrador y cuadrar la caja al final del día.',
    problem: 'Anotar las ventas a mano y cerrar el día sin saber por qué no cuadra la caja.',
    audience: 'Tiendas, comercios y otros negocios con venta de mostrador.',
    scope: 'Venta de mostrador, tickets y cortes de caja.',
  },
];
/** La misma para toda la familia, también para las planeadas. */
export const LICENSE = 'AGPL 3.0 o posterior';
export const app = (id: string) => all.find((a) => a.id === id)!;
export const byStatus = (s: Status) => all.filter((a) => a.status === s);
export const statusText = (a: App) =>
  a.status === 'planeada' ? 'Planeada'
  : a.status === 'disponible' ? `Disponible, versión ${a.version}`
  : `Estable, versión ${a.version}. Publicación en preparación`;
/** «A, B y C» */
export const names = (l: App[]) => new Intl.ListFormat('es').format(l.map((a) => a.name));
