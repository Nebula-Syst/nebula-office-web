import { apps, byId, icon } from '../data.mjs';

const DAY = [
  ['07:45', 'shifts', 'Ves quién entra hoy y quién ha pedido el día.'],
  ['08:30', 'crm', 'Llama una clienta. Su ficha dice qué le hiciste el año pasado.'],
  ['09:10', 'invoicing', 'Le mandas el presupuesto antes de colgar.'],
  ['11:00', 'inventory', 'Quedan dos filtros. Los pides antes de quedarte sin ellos.'],
  ['13:20', 'point-of-sale', 'Cobras en el mostrador y das el recibo.'],
  ['16:00', 'field-service', 'El equipo sale a un domicilio con la dirección y el trabajo apuntados.'],
  ['18:30', 'expenses', 'Apuntas el ticket de la gasolina y listo.'],
  ['20:00', 'accounting', 'Cierras el día con las cuentas hechas.'],
];
const others = apps.filter((a) => ['Finanzas', 'Negocios'].includes(a.area) && !DAY.some(([, id]) => id === a.id));

export default {
  path: '/negocios/',
  title: 'Negocios | Nebula Office',
  description: 'Clientes, turnos, facturas, existencias y caja. Así sería un día de trabajo con Nebula Office.',
  className: 'negocios',
  body: `<div class="ancho">
<h1>Un día en Taller El Ejemplo</h1>
<p class="entrada">Un negocio pequeño usa muchas herramientas sin darse cuenta. Así sería con todas en la misma suite.</p>
<ol class="dia">${DAY.map(([time, id, text]) => `<li><time>${time}</time><strong><a href="/${id}/descargar/">${icon(id, 54)}${byId(id).name}</a></strong><span>${text}</span></li>`).join('\n')}</ol>
<section class="seccion"><h2>Y si tu negocio es otro</h2><p class="entrada">También para despachos, guarderías, alquileres o empresas con vehículos.</p>
<ul class="otras">${others.map((a) => `<li>${icon(a.id, 50)}<span><strong><a href="/${a.id}/descargar/">${a.name}</a></strong><span>${a.desc}</span></span></li>`).join('\n')}</ul></section>
<section class="cierre seccion"><div><h2>Las apps de negocio están en camino</h2><p class="entrada">Mientras tanto, ya puedes tomar notas y escribir con Notes y Mark.</p></div><div class="botones"><a class="boton" href="/notes/descargar/">Descargar Notes</a><a class="boton" href="/mark/descargar/">Descargar Mark</a></div></section>
</div>`,
};
