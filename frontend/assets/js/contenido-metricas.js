/* Metas y seguidores de contenido: datos privados por usuario, red y mes. */
window.contenidoMetricas = (() => {
  const $ = id => document.getElementById(id);
  const actual = new Date();
  const mesInput = $('cont-metricas-mes');
  mesInput.value = `${actual.getFullYear()}-${String(actual.getMonth() + 1).padStart(2, '0')}`;
  let usuario = null, red = 'instagram', publicaciones = [], metas = [], seguidores = [];
  let carga = 0, estadoMetas = 'cargando', estadoSeguidores = 'cargando';
  let claveInputs = '', guardandoMeta = false, guardandoSeguidores = false;
  const numero = valor => Number(valor).toLocaleString('es-CO');
  const mesValido = mes => /^\d{4}-(0[1-9]|1[0-2])$/.test(mes) && Number(mes.slice(0, 4)) >= 1;
  const mesNombre = mes => new Intl.DateTimeFormat('es-CO', { month:'long', year:'numeric', timeZone:'UTC' }).format(new Date(`${mes}-01T12:00:00Z`));
  function mesAnterior(mes) {
    const [anio, numeroMes] = mes.split('-').map(Number);
    return numeroMes === 1 ? `${anio - 1}-12` : `${anio}-${String(numeroMes - 1).padStart(2, '0')}`;
  }
  function mostrarError(id, estado) {
    const el = $(id);
    const error = estado === 'falta' ? 'Falta activar las estadísticas en Supabase. Ejecuta el SQL de métricas y actualiza la página.' : estado === 'error' ? 'No se pudieron cargar los datos. Actualiza la página para reintentar.' : '';
    el.hidden = !error;
    el.textContent = error;
  }
  function renderizar() {
    const mes = mesInput.value;
    const valido = mesValido(mes);
    const clave = `${usuario || ''}:${red}:${mes}`;
    const nuevo = clave !== claveInputs;
    if (nuevo) claveInputs = clave;
    const meta = valido ? metas.find(x => x.red === red && x.mes === `${mes}-01`) : null;
    const dato = valido ? seguidores.find(x => x.red === red && x.mes === `${mes}-01`) : null;
    const anterior = valido ? seguidores.find(x => x.red === red && x.mes === `${mesAnterior(mes)}-01`) : null;
    if (nuevo || document.activeElement !== $('cont-meta-input')) $('cont-meta-input').value = meta ? meta.meta : '';
    if (nuevo || document.activeElement !== $('cont-seguidores-input')) $('cont-seguidores-input').value = dato ? dato.seguidores : '';
    const metaDisponible = !!usuario && valido && estadoMetas === 'listo';
    const segDisponible = !!usuario && valido && estadoSeguidores === 'listo';
    $('cont-meta-input').disabled = !metaDisponible || guardandoMeta;
    $('cont-meta-form').querySelector('button').disabled = !metaDisponible || guardandoMeta;
    $('cont-seguidores-input').disabled = !segDisponible || guardandoSeguidores;
    $('cont-seguidores-form').querySelector('button').disabled = !segDisponible || guardandoSeguidores;
    mostrarError('cont-meta-error', estadoMetas);
    mostrarError('cont-seguidores-error', estadoSeguidores);

    const videos = valido ? publicaciones.filter(p => p.redes?.includes(red) && p.formato === 'video' && p.estado === 'publicado' && p.fecha?.slice(0, 7) === mes).length : 0;
    const sinFecha = publicaciones.filter(p => p.redes?.includes(red) && p.formato === 'video' && p.estado === 'publicado' && !p.fecha).length;
    const porcentaje = meta?.meta > 0 ? Math.round(videos / meta.meta * 100) : null;
    $('cont-meta-numero').textContent = metaDisponible ? `${numero(videos)} / ${meta?.meta > 0 ? numero(meta.meta) : '—'} videos` : '—';
    $('cont-meta-porcentaje').textContent = porcentaje === null ? 'Sin meta' : `${numero(porcentaje)}%`;
    $('cont-meta-barra').style.width = `${Math.min(100, porcentaje || 0)}%`;
    $('cont-meta-barra').parentElement.setAttribute('aria-valuenow', String(Math.min(100, porcentaje || 0)));
    $('cont-meta-detalle').textContent = !metaDisponible ? (estadoMetas === 'cargando' ? 'Cargando meta…' : 'No hay datos disponibles.') : porcentaje === null ? 'Agrega una meta para este mes.' : videos >= meta.meta ? '¡Meta alcanzada!' : `Te ${meta.meta - videos === 1 ? 'falta' : 'faltan'} ${numero(meta.meta - videos)} ${meta.meta - videos === 1 ? 'video' : 'videos'} para tu meta.`;
    $('cont-meta-ayuda').textContent = 'Se cuentan videos publicados según su fecha de publicación.' + (sinFecha ? ` Hay ${numero(sinFecha)} ${sinFecha === 1 ? 'video publicado sin fecha' : 'videos publicados sin fecha'}; agrega la fecha para incluirlos.` : '');

    $('cont-seguidores-mes').textContent = valido ? `${red === 'instagram' ? 'Instagram' : 'TikTok'} · ${mesNombre(mes)}` : 'Selecciona un mes';
    $('cont-seguidores-total').textContent = segDisponible && dato ? numero(dato.seguidores) : '—';
    const cambio = $('cont-seguidores-cambio');
    cambio.classList.remove('sube','baja');
    if (!segDisponible) cambio.textContent = estadoSeguidores === 'cargando' ? 'Cargando…' : 'Sin datos';
    else if (!dato) cambio.textContent = 'Agrega el total del mes';
    else if (!anterior) cambio.textContent = 'Sin datos del mes anterior';
    else {
      const diferencia = dato.seguidores - anterior.seguidores;
      const porcentajeCambio = anterior.seguidores > 0 ? ` (${diferencia > 0 ? '+' : ''}${(diferencia / anterior.seguidores * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })}%)` : '';
      cambio.textContent = `${diferencia > 0 ? '+' : diferencia < 0 ? '−' : ''}${numero(Math.abs(diferencia))}${porcentajeCambio} vs. mes anterior`;
      if (diferencia > 0) cambio.classList.add('sube');
      if (diferencia < 0) cambio.classList.add('baja');
    }
    const historial = segDisponible && valido ? seguidores.filter(x => x.red === red && x.mes <= `${mes}-01`).sort((a,b) => b.mes.localeCompare(a.mes)).slice(0, 6) : [];
    $('cont-seguidores-historial').innerHTML = historial.length ? `<h4>Últimos registros</h4>${historial.map(x => `<div><span>${mesNombre(x.mes.slice(0,7))}</span><strong>${numero(x.seguidores)}</strong></div>`).join('')}` : '';
  }
  async function iniciar(nuevoUsuario) {
    const version = ++carga;
    if (usuario !== nuevoUsuario) publicaciones = [];
    usuario = nuevoUsuario; metas = []; seguidores = [];
    estadoMetas = estadoSeguidores = 'cargando';
    renderizar();
    const consultar = async tabla => {
      try { return await sb.from(tabla).select('red,mes,' + (tabla === 'contenido_metas' ? 'meta' : 'seguidores')).eq('usuario_id', nuevoUsuario).order('mes', { ascending: false }); }
      catch (error) { return { error }; }
    };
    const [m, s] = await Promise.all([consultar('contenido_metas'), consultar('contenido_seguidores')]);
    if (version !== carga || usuario !== nuevoUsuario) return;
    const estado = resultado => resultado.error ? (['PGRST205','42P01'].includes(resultado.error.code) ? 'falta' : 'error') : 'listo';
    estadoMetas = estado(m); estadoSeguidores = estado(s);
    metas = m.error ? [] : (m.data || []); seguidores = s.error ? [] : (s.data || []);
    renderizar();
  }
  function actualizar(nuevoUsuario, nuevaRed, nuevasPublicaciones) {
    if (!nuevoUsuario && usuario) { ++carga; usuario = null; metas = []; seguidores = []; estadoMetas = estadoSeguidores = 'cargando'; }
    red = nuevaRed; publicaciones = nuevasPublicaciones || [];
    renderizar();
  }
  async function guardar(event, tipo) {
    event.preventDefault();
    if (!usuario || !mesValido(mesInput.value)) return;
    const esMeta = tipo === 'meta';
    if ((esMeta ? estadoMetas : estadoSeguidores) !== 'listo' || (esMeta ? guardandoMeta : guardandoSeguidores)) return;
    const input = $(esMeta ? 'cont-meta-input' : 'cont-seguidores-input');
    if (!input.reportValidity()) return;
    const valor = Number(input.value);
    if (!Number.isSafeInteger(valor) || valor < 0 || valor > (esMeta ? 10000 : 1000000000)) return;
    const userActual = usuario, redActual = red, mes = `${mesInput.value}-01`, version = carga;
    if (esMeta) guardandoMeta = true; else guardandoSeguidores = true;
    let guardado = false;
    renderizar();
    try {
      const registro = { usuario_id:userActual, red:redActual, mes, [esMeta ? 'meta' : 'seguidores']:valor };
      const { error } = await sb.from(esMeta ? 'contenido_metas' : 'contenido_seguidores').upsert(registro, { onConflict:'usuario_id,red,mes' });
      if (error) throw error;
      if (version !== carga || usuario !== userActual) return;
      const lista = esMeta ? metas : seguidores;
      const i = lista.findIndex(x => x.red === redActual && x.mes === mes);
      if (i < 0) lista.push(registro); else lista[i] = registro;
      guardado = true;
      showToast(esMeta ? '✅ Meta guardada' : '✅ Seguidores guardados');
    } catch (error) {
      if (version === carga && usuario === userActual) {
        const el = $(esMeta ? 'cont-meta-error' : 'cont-seguidores-error');
        el.hidden = false; el.textContent = 'No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.';
      }
    } finally {
      if (esMeta) guardandoMeta = false; else guardandoSeguidores = false;
      // Conserva el mensaje si falla y evita representar una cifra que no se guardó.
      if (version === carga && usuario === userActual) {
        $(esMeta ? 'cont-meta-input' : 'cont-seguidores-input').disabled = false;
        $(esMeta ? 'cont-meta-form' : 'cont-seguidores-form').querySelector('button').disabled = false;
        if (guardado) renderizar();
      }
    }
  }
  mesInput.addEventListener('change', renderizar);
  $('cont-meta-form').addEventListener('submit', event => guardar(event, 'meta'));
  $('cont-seguidores-form').addEventListener('submit', event => guardar(event, 'seguidores'));
  renderizar();
  return { iniciar, actualizar };
})();
