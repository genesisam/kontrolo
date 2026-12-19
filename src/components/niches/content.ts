export type IndustryType = 'pms' | 'erp' | 'pos';
export type ComparisonRow = { aspect: string; without: string; with: string };
export type NicheCopy = { intro: string; whatIs: string; howItWorks: string; benefits: string[]; whoIsFor: string; cta: string };
export function nicheCopy(industryName: string): Record<IndustryType, NicheCopy> {
  return {
  pms: {
    intro: `El software PMS (Property Management System) de Kontrolo es la solución de gestión hotelera más completa para ${industryName} en Colombia. Centraliza reservas, check-in, check-out, housekeeping, facturación electrónica DIAN y reportes en una única plataforma en la nube, accesible desde cualquier dispositivo.`,
    whatIs: `Un PMS para ${industryName} es el núcleo operativo de tu establecimiento. Permite gestionar la disponibilidad de habitaciones en tiempo real, automatizar la comunicación con huéspedes, integrarse con channel managers (Booking.com, Airbnb, Expedia) y generar reportes de ocupación, RevPAR y ADR de forma instantánea. Kontrolo lleva el PMS más allá: incluye módulo de facturación electrónica DIAN integrada, punto de venta para restaurante o bar, y control de inventarios.`,
    howItWorks: `Con Kontrolo PMS para ${industryName}, tu equipo accede a un panel centralizado donde puede ver el estado de cada habitación, gestionar reservas directas o de OTAs, registrar consumos del huésped y emitir la factura electrónica al momento del check-out. Todo en cuestión de segundos y con trazabilidad completa.`,
    benefits: [
      `Check-in y check-out más rápidos con procesos automatizados`,
      `Integración directa con Booking.com, Expedia y Airbnb`,
      `Facturación electrónica DIAN automática al momento del check-out`,
      `Reportes de ocupación, RevPAR y ADR en tiempo real para tomar mejores decisiones`,
      `Gestión de housekeeping y mantenimiento desde el celular`,
      `Módulo de CRM para fidelizar huéspedes y aumentar reservas directas`,
    ],
    whoIsFor: `Kontrolo PMS está diseñado para ${industryName} en Colombia: hoteles boutique, hostales, apartahoteles, posadas, glamping, resorts y cualquier establecimiento de hospedaje que necesite gestionar reservas y cumplir con la facturación electrónica DIAN.`,
    cta: `Si estás buscando un software de gestión hotelera PMS para ${industryName} que incluya facturación DIAN, point of sale y reportes avanzados en un solo lugar, Kontrolo es la solución que necesitas. Agenda una demo gratuita hoy.`,
  },
  erp: {
    intro: `El software ERP (Enterprise Resource Planning) de Kontrolo es la plataforma de gestión empresarial en la nube diseñada para ${industryName} en Colombia. Integra contabilidad, inventarios, compras, nómina, tesorería y facturación electrónica DIAN en un único sistema, eliminando silos de información y procesos manuales.`,
    whatIs: `Un ERP para ${industryName} centraliza todas las operaciones de tu empresa en una sola base de datos. Desde la compra de materias primas hasta la emisión de la factura electrónica al cliente, cada transacción queda registrada automáticamente en contabilidad, actualiza el inventario y alimenta los reportes financieros en tiempo real. Kontrolo ERP está adaptado a la normativa colombiana: NIIF, retenciones, IVA, ICA y facturación electrónica DIAN.`,
    howItWorks: `Con Kontrolo ERP para ${industryName}, tu equipo de ventas registra un pedido, el sistema verifica el inventario, genera la orden de producción o compra si es necesario, y emite la factura electrónica DIAN en segundos. Contabilidad ve el asiento automáticamente y gerencia accede al estado financiero actualizado al instante.`,
    benefits: [
      `Facturación electrónica DIAN integrada con ventas y contabilidad`,
      `Contabilidad NIIF automatizada con asientos en cada transacción`,
      `Control de inventarios en tiempo real con alertas de stock mínimo`,
      `Módulo de compras con aprobaciones, órdenes de compra y seguimiento a proveedores`,
      `Nómina electrónica integrada y liquidación automática de prestaciones`,
      `Dashboards financieros con flujo de caja, P&L y balance general en tiempo real`,
    ],
    whoIsFor: `Kontrolo ERP está diseñado para ${industryName} en Colombia: empresas de manufactura, distribución, servicios, retail y comercio que necesitan centralizar operaciones, cumplir con la DIAN y tener visibilidad financiera completa sin manejar múltiples sistemas.`,
    cta: `Si buscas un ERP en la nube para ${industryName} que incluya facturación electrónica DIAN, contabilidad NIIF y control de inventarios en un solo sistema, Kontrolo es la solución colombiana que necesitas. Agenda tu demo gratuita.`,
  },
  pos: {
    intro: `El software POS (Punto de Venta) de Kontrolo es la solución de ventas en la nube diseñada para ${industryName} en Colombia. Gestiona ventas, caja, inventarios y facturación electrónica DIAN desde cualquier dispositivo, con sincronización en tiempo real y reportes avanzados para tomar mejores decisiones.`,
    whatIs: `Un POS para ${industryName} va mucho más allá de una caja registradora. Kontrolo POS permite registrar ventas, gestionar múltiples métodos de pago (efectivo, tarjeta, transferencia), controlar el inventario automáticamente con cada venta, emitir facturas electrónicas DIAN y tiquetes de caja, y ver los reportes de ventas por producto, categoría, vendedor o turno. Todo en la nube, sin perder información.`,
    howItWorks: `Con Kontrolo POS para ${industryName}, el cajero registra la venta en segundos, el sistema descuenta automáticamente del inventario, genera la factura electrónica o tiquete, y actualiza los reportes de ventas en tiempo real. Gerencia puede ver desde cualquier lugar cuánto se vendió, cuál es el producto estrella y cómo va el flujo de caja del día.`,
    benefits: [
      `Facturación electrónica DIAN y tiquetes POS desde el mismo sistema`,
      `Control de inventarios automático con cada venta — sin conteos manuales`,
      `Reportes de ventas por producto, categoría, turno y vendedor en tiempo real`,
      `Gestión de múltiples cajas y sucursales desde un panel central`,
      `Integración con básculas, lectores de código de barras e impresoras térmicas`,
      `Módulo de fidelización de clientes y descuentos por cliente frecuente`,
    ],
    whoIsFor: `Kontrolo POS está diseñado para ${industryName} en Colombia: restaurantes, cafeterías, tiendas de retail, supermercados, panaderías, ferreterías y cualquier negocio que necesite gestionar ventas con facturación electrónica DIAN de forma ágil y confiable.`,
    cta: `Si buscas un software POS para ${industryName} con facturación electrónica DIAN, control de inventarios y reportes avanzados en un solo sistema, Kontrolo es la solución que necesitas. Agenda tu demo gratuita hoy.`,
  },
  };
}
export function comparison(industryName: string): Record<IndustryType, { title: string; rows: ComparisonRow[] }> {
  return {
  pms: {
    title: `Gestión hotelera para ${industryName}: con y sin Kontrolo PMS`,
    rows: [
      { aspect: 'Reservas', without: 'Planilla Excel o cuaderno físico, propenso a errores y dobles reservas', with: 'Panel de disponibilidad en tiempo real con sincronización automática de OTAs' },
      { aspect: 'Check-in / Check-out', without: 'Proceso manual de 10–15 minutos, filas y quejas de huéspedes', with: 'Check-in ágil con asignación automática de habitación' },
      { aspect: 'Facturación DIAN', without: 'Software externo, errores de digitación y riesgo de multas DIAN', with: 'Factura electrónica emitida automáticamente al momento del check-out' },
      { aspect: 'Housekeeping', without: 'Comunicación por radio o WhatsApp, estados de habitación desactualizados', with: 'Estado de cada habitación actualizado desde el celular del ama de llaves' },
      { aspect: 'Reportes', without: 'Consolidar datos manualmente al final del mes, sin visibilidad en tiempo real', with: 'RevPAR, ADR, ocupación y Revenue por categoría disponibles en tiempo real' },
      { aspect: 'Channel Manager', without: 'Actualizar tarifas y disponibilidad manualmente en cada OTA — riesgo de overbooking', with: 'Sincronización automática con Booking.com, Expedia y Airbnb' },
      { aspect: 'Costos operativos', without: 'Personal extra para tareas administrativas repetitivas', with: 'Menos tareas repetitivas gracias a la automatización' },
    ],
  },
  erp: {
    title: `Gestión empresarial para ${industryName}: con y sin Kontrolo ERP`,
    rows: [
      { aspect: 'Facturación DIAN', without: 'Software separado, ingreso manual de datos, errores frecuentes y riesgo de sanciones', with: 'Factura electrónica DIAN integrada con ventas y contabilidad' },
      { aspect: 'Contabilidad', without: 'Contador externo, cierre mensual tardío y sin visibilidad financiera inmediata', with: 'Asientos automáticos con cada transacción — balance actualizado al instante' },
      { aspect: 'Inventarios', without: 'Conteos físicos periódicos, desabastecimiento frecuente y pérdidas por merma', with: 'Control en tiempo real con alertas de stock mínimo y trazabilidad por lote' },
      { aspect: 'Compras', without: 'Órdenes de compra en papel o email, sin seguimiento ni aprobaciones formales', with: 'Flujo de aprobación digital, OC automatizadas y evaluación de proveedores' },
      { aspect: 'Nómina', without: 'Liquidación manual en Excel con riesgo de errores en prestaciones y retenciones', with: 'Nómina electrónica DIAN integrada, cálculo automático de prestaciones sociales' },
      { aspect: 'Reportes financieros', without: 'Información dispersa en varios sistemas — imposible tener P&L real en tiempo real', with: 'P&L, flujo de caja y balance general disponibles en el dashboard en segundos' },
      { aspect: 'Cumplimiento tributario', without: 'Riesgo de errores en IVA, retenciones e ICA — multas y cierres fiscales', with: 'Configuración automática de impuestos según normativa colombiana vigente' },
    ],
  },
  pos: {
    title: `Punto de venta para ${industryName}: con y sin Kontrolo POS`,
    rows: [
      { aspect: 'Velocidad de venta', without: 'Caja lenta, errores de digitación y filas largas que alejan a los clientes', with: 'Venta en segundos con búsqueda por código de barras, nombre o categoría' },
      { aspect: 'Facturación DIAN', without: 'Emitir facturas electrónicas por fuera, proceso lento y propenso a errores', with: 'Factura electrónica y tiquete POS generados automáticamente en la misma pantalla' },
      { aspect: 'Control de inventario', without: 'Sin descuento automático — el inventario siempre está desactualizado', with: 'Cada venta descuenta en tiempo real del inventario con alertas de stock bajo' },
      { aspect: 'Múltiples sucursales', without: 'Imposible ver ventas de todas las tiendas en un solo lugar', with: 'Panel central con ventas, caja y stock de todas las sucursales en tiempo real' },
      { aspect: 'Métodos de pago', without: 'Solo efectivo o tarjeta — sin gestión de combinación de medios de pago', with: 'Efectivo, tarjeta, transferencia, QR y cobro mixto en una sola transacción' },
      { aspect: 'Reportes de ventas', without: 'Conteo manual al cierre — sin saber qué productos venden más o cuál vendedor rinde más', with: 'Ranking de productos, análisis por turno y desempeño por vendedor en tiempo real' },
      { aspect: 'Fidelización', without: 'Sin registro de clientes — cada comprador es anónimo, cero recompra incentivada', with: 'CRM integrado: historial de compras, puntos de fidelidad y descuentos automáticos' },
    ],
  },
  };
}

/** Versión corta de la comparación para la sección antes/después (5 puntos por lado). */
export const vsShort: Record<IndustryType, { bad: string[]; good: string[] }> = {
  pms: {
    bad: ['Reservas en Excel o en un cuaderno', 'Check-in manual con filas en recepción', 'Facturas en un software aparte', 'Limpieza coordinada por WhatsApp', 'Reportes armados a fin de mes'],
    good: ['Disponibilidad en vivo, sincronizada con las OTA', 'Check-in ágil con habitación asignada', 'Factura DIAN al hacer check-out', 'Estado de cada habitación en el celular', 'Ocupación, ADR y RevPAR al día'],
  },
  erp: {
    bad: ['Facturador aparte y datos digitados dos veces', 'Cierre contable tardío', 'Inventario contado a mano', 'Compras por correo sin seguimiento', 'Nómina liquidada en Excel'],
    good: ['Factura DIAN conectada con ventas y contabilidad', 'Asientos automáticos en cada transacción', 'Inventario en vivo con alertas de mínimo', 'Órdenes de compra con aprobación', 'Nómina electrónica integrada'],
  },
  pos: {
    bad: ['Caja lenta y filas largas', 'Facturación electrónica por fuera', 'Inventario siempre desactualizado', 'Sin ver las ventas de cada sucursal', 'Cierre de caja contando a mano'],
    good: ['Venta en segundos con lector de código', 'Factura o documento POS en la misma pantalla', 'Cada venta descuenta del inventario', 'Todas las sucursales en un panel', 'Ventas por producto, turno y vendedor'],
  },
};
