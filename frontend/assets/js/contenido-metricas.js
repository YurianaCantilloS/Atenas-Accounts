/* Metas y seguidores de contenido: datos privados por usuario, red y mes. */
window.contenidoMetricas = (() => {
  const $ = id => document.getElementById(id);
  const actual = new Date();
  const mesDeFecha = fecha => `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`;
  let ultimoMesHoy = mesDeFecha(actual);
  const mesInput = $('cont-metricas-mes');
  mesInput.value = ultimoMesHoy;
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
  function mesCorto(mes) {
    const partes = new Intl.DateTimeFormat('es-CO', { month:'short', year:'2-digit', timeZone:'UTC' })
      .formatToParts(new Date(`${mes}-01T12:00:00Z`));
    return `${partes.find(p => p.type === 'month').value.replace('.', '')} ${partes.find(p => p.type === 'year').value}`;
  }
  function sincronizarSelectores(mes) {
    if (!mesValido(mes)) return;
    const [anio, numeroMes] = mes.split('-').map(Number);
    const aniosGuardados = [...metas, ...seguidores].map(x => Number(String(x.mes).slice(0, 4))).filter(x => x >= 1 && x <= 9999);
    const desde = Math.max(1, Math.min(actual.getFullYear() - 10, anio, ...aniosGuardados));
    const hasta = Math.min(9999, Math.max(actual.getFullYear() + 10, anio, ...aniosGuardados));
    const meses = Array.from({length:12}, (_, i) => new Intl.DateTimeFormat('es-CO', { month:'long', timeZone:'UTC' }).format(new Date(Date.UTC(2026, i, 1))));
    for (const [idMes, idAnio] of [['cont-meta-mes','cont-meta-anio'],['cont-seguidores-mes-selector','cont-seguidores-anio']]) {
      const selectorMes = $(idMes), selectorAnio = $(idAnio);
      if (!selectorMes.options.length) selectorMes.innerHTML = meses.map((nombre, i) => `<option value="${String(i + 1).padStart(2, '0')}">${nombre.charAt(0).toUpperCase() + nombre.slice(1)}</option>`).join('');
      const rango = `${desde}:${hasta}`;
      if (selectorAnio.dataset.rango !== rango) {
        selectorAnio.innerHTML = Array.from({length:hasta - desde + 1}, (_, i) => `<option value="${desde + i}">${desde + i}</option>`).join('');
        selectorAnio.dataset.rango = rango;
      }
      selectorMes.value = String(numeroMes).padStart(2, '0');
      selectorAnio.value = String(anio);
    }
  }
  function mostrarError(id, estado) {
    const el = $(id);
    const error = estado === 'falta' ? 'Falta activar las estadísticas en Supabase. Ejecuta el SQL de métricas y actualiza la página.' : estado === 'error' ? 'No se pudieron cargar los datos. Actualiza la página para reintentar.' : '';
    el.hidden = !error;
    el.textContent = error;
  }
  function renderizar() {
    const mes = mesInput.value;
    sincronizarSelectores(mes);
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
    $('cont-meta-ayuda').dataset.contAdvertencia = String(sinFecha > 0);

    $('cont-seguidores-mes').textContent = valido ? `${red === 'instagram' ? 'Instagram' : 'TikTok'} · ${mesNombre(mes)}` : 'Selecciona un mes';
    $('cont-seguidores-total').textContent = segDisponible && dato ? numero(dato.seguidores) : '—';
    const cambio = $('cont-seguidores-cambio');
    cambio.classList.remove('sube','baja');
    if (!segDisponible) cambio.textContent = estadoSeguidores === 'cargando' ? 'Cargando…' : 'Sin datos';
    else if (!dato) cambio.textContent = 'Agrega el inicio del mes';
    else if (!anterior) cambio.textContent = 'Sin datos del mes anterior';
    else {
      const diferencia = dato.seguidores - anterior.seguidores;
      const porcentajeCambio = anterior.seguidores > 0 ? ` (${diferencia > 0 ? '+' : ''}${(diferencia / anterior.seguidores * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })}%)` : '';
      cambio.textContent = `${diferencia > 0 ? '+' : diferencia < 0 ? '−' : ''}${numero(Math.abs(diferencia))}${porcentajeCambio} vs. inicio del mes anterior`;
      if (diferencia > 0) cambio.classList.add('sube');
      if (diferencia < 0) cambio.classList.add('baja');
    }
    const periodos = [];
    if (segDisponible && valido) {
      let periodo = mes;
      for (let i = 0; i < 6 && mesValido(periodo); i++) {
        periodos.unshift(periodo);
        periodo = mesAnterior(periodo);
      }
    }
    const puntos = periodos.map(periodo => ({
      mes: periodo,
      dato: seguidores.find(x => x.red === red && x.mes === `${periodo}-01`)
    }));
    const registrados = puntos.filter(p => p.dato);
    const maximo = Math.max(1, ...registrados.map(p => Number(p.dato.seguidores)));
    $('cont-seguidores-historial').innerHTML = segDisponible && valido ?
      `<div class="cont-seguidores-titulo-grafico"><h4>Seguidores al iniciar cada mes</h4><span>Últimos 6 meses</span></div><div class="cont-seguidores-grafico" role="list" aria-label="Seguidores al inicio de los últimos seis meses">${puntos.map(({mes: periodo, dato: punto}) => {
        const etiqueta = mesNombre(periodo);
        const cantidad = punto ? numero(punto.seguidores) : 'Sin registro';
        const altura = punto && punto.seguidores > 0 ? Math.max(4, punto.seguidores / maximo * 100) : 0;
        return `<div class="cont-seguidores-columna${periodo === mes ? ' seleccionado' : ''}" role="listitem" aria-label="${etiqueta}: ${cantidad}"><span class="cont-seguidores-cifra">${punto ? cantidad : '—'}</span><span class="cont-seguidores-espacio"><span class="cont-seguidores-barra${punto ? '' : ' sin-dato'}" style="height:${altura}%"></span></span><span class="cont-seguidores-etiqueta">${mesCorto(periodo)}</span></div>`;
      }).join('')}</div>${registrados.length ? `<details class="cont-seguidores-valores"><summary>Ver valores</summary>${registrados.map(({mes: periodo, dato: punto}) => `<div><span>${mesNombre(periodo)}</span><strong>${numero(punto.seguidores)}</strong></div>`).join('')}</details>` : '<p class="cont-seguidores-vacio">Los meses que registres aparecerán aquí.</p>'}` : '';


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
    let guardado = false, avisoSincronizacion = '';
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
      if (!esMeta) {
        // El trigger guarda el total en el perfil en la misma transacción.
        try {
          const perfil = await sb.from('contenido_perfiles').select('seguidores_actuales')
            .eq('usuario_id', userActual).eq('red', redActual).maybeSingle();
          if (perfil.error || !perfil.data || perfil.data.seguidores_actuales !== valor) throw perfil.error || new Error('sin sincronizar');
          if (version === carga && usuario === userActual)
            window.dispatchEvent(new CustomEvent('contenido:seguidores-sincronizados', { detail:{ usuario:userActual, red:redActual, seguidores:valor } }));
        } catch {
          avisoSincronizacion = 'El total mensual se guardó, pero no se actualizó la vista previa. Activa la sincronización en Supabase e inténtalo de nuevo.';
        }
      }
      if (version === carga && usuario === userActual) showToast(esMeta ? '✅ Meta guardada' : '✅ Seguidores guardados');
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
        if (guardado) {
          renderizar();
          if (avisoSincronizacion) {
            const aviso = $('cont-seguidores-error');
            aviso.hidden = false; aviso.textContent = avisoSincronizacion;
          }
        }
      }
    }
  }
  function verificarMesActual() {
    const nuevoMes = mesDeFecha(new Date());
    if (nuevoMes !== ultimoMesHoy) {
      const estabaEnMesActual = mesInput.value === ultimoMesHoy;
      ultimoMesHoy = nuevoMes;
      if (estabaEnMesActual) { mesInput.value = nuevoMes; renderizar(); window.dispatchEvent(new CustomEvent('contenido:mes-cambiado')); }
    }
  }
  window.addEventListener('focus', verificarMesActual);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) verificarMesActual(); });
  setInterval(verificarMesActual, 60000);
  mesInput.addEventListener('change', () => { renderizar(); window.dispatchEvent(new CustomEvent('contenido:mes-cambiado')); });
  for (const [idMes, idAnio] of [['cont-meta-mes','cont-meta-anio'],['cont-seguidores-mes-selector','cont-seguidores-anio']]) {
    const cambiar = () => {
      mesInput.value = `${String($(idAnio).value).padStart(4, '0')}-${$(idMes).value}`;
      renderizar();
      window.dispatchEvent(new CustomEvent('contenido:mes-cambiado'));
    };
    $(idMes).addEventListener('change', cambiar);
    $(idAnio).addEventListener('change', cambiar);
  }
  $('cont-meta-form').addEventListener('submit', event => guardar(event, 'meta'));
  $('cont-seguidores-form').addEventListener('submit', event => guardar(event, 'seguidores'));
  renderizar();
  return { iniciar, actualizar };
})();
