export const apps = [
  {
    id: 'nominacore', name: 'NominaCore', area: 'Nómina', url: '/nomina/', color: '#1249d1', version: '0.108',
    lead: 'Calcula, timbra y explica la nómina de una empresa mexicana.',
    platforms: 'Windows, macOS y Linux, o servidor para varios usuarios',
    shot: 'Nómina del periodo en NominaCore, con empleados ficticios.',
  },
  {
    id: 'contacore', name: 'ContaCore', area: 'Contabilidad', url: '/contabilidad/', color: '#113b2f', version: '0.17',
    lead: 'Lleva la contabilidad del mes, de los CFDI a la declaración.',
    platforms: 'Windows y Linux, o desde el navegador',
    shot: 'Inicio de ContaCore, con una empresa de ejemplo.',
  },
];
export const app = (id: string) => apps.find((a) => a.id === id)!;

/** Planeadas: sin desarrollo ni fecha. */
export const planned = [
  { id: 'inventariocore', name: 'InventarioCore', area: 'Control de almacén', lead: 'Existencias, entradas, salidas y conteos, en uno o varios almacenes.' },
  { id: 'comercialcore', name: 'ComercialCore', area: 'Comercial', lead: 'Clientes, productos, facturas, recibos de pago y cobranza.' },
  { id: 'poscore', name: 'POSCore', area: 'Punto de venta', lead: 'Venta de mostrador, tickets y cortes de caja para comercios.' },
];
