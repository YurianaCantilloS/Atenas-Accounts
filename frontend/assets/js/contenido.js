/* Planificador de contenido: datos y portadas privados por usuario en Supabase. */
const contenido = (() => {
  const vista = document.getElementById('view-contenido');
  const iconosMarca = { instagram: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"/></svg>", tiktok: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></svg>" };
  vista.querySelectorAll('[data-cont-icon]').forEach(el => { el.innerHTML = iconosMarca[el.dataset.contIcon] || ''; });
  const dialogo = document.getElementById('cont-dialogo');
  const dialogoPublicados = document.getElementById('cont-publicados-dialogo');
  const formulario = document.getElementById('cont-detalle-form');
  const formularioIdea = document.getElementById('cont-idea-form');
  const formularioPerfil = document.getElementById('cont-perfil-form');
  const archivoPortada = document.getElementById('cont-portada-archivo');
  const imagenPortada = document.getElementById('cont-portada-vista');
  const videoPortada = document.getElementById('cont-video-vista');
  const buscar = document.getElementById('cont-buscar');
  const errorFormulario = document.getElementById('cont-error-form');
  const descartar = document.getElementById('cont-descartar');
  const alerta = document.getElementById('cont-aviso');
  const confirmar = document.getElementById('cont-confirmar-eliminar');
  const estados = [
    ['idea', 'Ideas'], ['desarrollo', 'En desarrollo'],
    ['listo', 'Listos para publicar'], ['publicado', 'Publicados']
  ];
  const iconosEstado = { idea: 'star', desarrollo: 'pencil', listo: 'check', publicado: 'trend' };
  const formatos = { video: 'Video / reel', carrusel: 'Carrusel', foto: 'Foto' };
  const redes = { instagram: 'Instagram', tiktok: 'TikTok' };
  const vacioPerfil = () => ({ nombre: '', orden: [], orden_kanban: [], seguidores_actuales: null });
  let usuario = null;
  let red = 'instagram';
  let publicaciones = [];
  let perfiles = { instagram: vacioPerfil(), tiktok: vacioPerfil() };
  let portadas = new Map();
  let listo = false;
  let ocupado = false;
  let generacion = 0;
  let idEditando = null;
  let portadaAnterior = null;
  let tipoPortadaAnterior = 'imagen';
  let quitarPortada = false;
  let urlTemporal = null;
  let modificado = false;
  let arrastre = null;
  let arrastreKanban = null;
  let arrastreTactil = null;
  let bloquearClickHasta = 0;

  function aviso(mensaje, reintentar = false) {
    alerta.hidden = !mensaje;
    alerta.querySelector('span').textContent = mensaje;
    document.getElementById('cont-reintentar').hidden = !reintentar;
  }
  function errorForm(mensaje = '') {
    errorFormulario.hidden = !mensaje;
    errorFormulario.textContent = mensaje;
  }
  function tipoError(error) {
    if (error?.code === 'PGRST205' || error?.code === '42P01')
      return 'Falta crear las tablas de Contenido en Supabase. Ejecuta la migración de contenido y vuelve a intentar.';
    return 'No se pudo conectar con Supabase. Revisa tu conexión y vuelve a intentar.';
  }
  function accesoValido() { return listo && !ocupado && !!usuario; }
  function ponerOcupado(valor) {
    ocupado = valor;
    formularioIdea.querySelector('button').disabled = valor || !listo;
    document.getElementById('cont-editar-perfil').disabled = valor || !listo;
    document.getElementById('cont-guardar').disabled = valor;
    document.getElementById('cont-eliminar').disabled = valor;
    document.getElementById('cont-eliminar-confirmar').disabled = valor;
    document.getElementById('cont-eliminar-cancelar').disabled = valor;
  }
  function ordenarPublicaciones(redActual = red) {
    const disponibles = publicaciones.filter(item => item.redes?.includes(redActual));
    const orden = perfiles[redActual].orden || [];
    const posiciones = new Map(orden.map((id, i) => [id, i]));
    return disponibles.slice().sort((a, b) => {
      const pa = posiciones.has(a.id) ? posiciones.get(a.id) : Infinity;
      const pb = posiciones.has(b.id) ? posiciones.get(b.id) : Infinity;
      return pa - pb || String(b.creado_en).localeCompare(String(a.creado_en)) || a.id.localeCompare(b.id);
    });
  }
  function mesSeleccionado() {
    return document.getElementById('cont-metricas-mes').value;
  }
  function correspondeAlMes(item) {
    const mes = mesSeleccionado();
    const fecha = item.estado === 'publicado' ? item.fecha : (item.fecha_grabacion || item.fecha);
    // Las ideas sin fecha siguen disponibles para poder planificarlas después.
    return !mes || !fecha || String(fecha).slice(0, 7) === mes;
  }
  function publicacionesVista(redActual = red) {
    const mes = mesSeleccionado();
    return ordenarPublicaciones(redActual).filter(item => {
      // Las publicaciones ya realizadas permanecen en el perfil durante los meses siguientes.
      if (item.estado === 'publicado') return !mes || !item.fecha || String(item.fecha).slice(0, 7) <= mes;
      return correspondeAlMes(item);
    });
  }
  function fechaLocalHoy() {
    const ahora = new Date();
    return `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, '0')}-${String(ahora.getDate()).padStart(2, '0')}`;
  }
  function fechaBonita(fecha) {
    if (!fecha) return 'Sin fecha';
    return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(fecha + 'T12:00:00Z'));
  }
  function renderizar() {
    vista.querySelectorAll('[data-cont-red]').forEach(boton => boton.setAttribute('aria-pressed', String(boton.dataset.contRed === red)));
    document.getElementById('cont-titulo-red').textContent = `Planificador · ${redes[red]}`;
    window.contenidoMetricas?.actualizar(usuario, red, publicaciones);
    const entradas = publicaciones.filter(item => item.redes?.includes(red) && correspondeAlMes(item));
    document.getElementById('cont-estados').innerHTML = estados.map(([id, nombre]) => {
      const cantidad = entradas.filter(item => item.estado === id).length;
      const etiqueta = id === 'publicado' ? 'button' : 'div';
      const accion = id === 'publicado' ? ' type="button" data-cont-ver-publicados aria-haspopup="dialog"' : '';
      return `<${etiqueta} class="cont-estado ${id}"${accion}><span class="cont-estado-top"><span class="cont-estado-titulo">${nombre}</span><span class="cont-estado-icono" aria-hidden="true">${ico(iconosEstado[id], 17)}</span></span><strong>${cantidad}</strong><small>${id === 'publicado' ? 'Ver publicaciones ›' : cantidad === 1 ? 'contenido' : 'contenidos'}</small></${etiqueta}>`;
    }).join('');
    const texto = buscar.value.trim().toLocaleLowerCase('es');
    const ordenTablero = ordenarTablero();
    const visibles = entradas.filter(item => !texto || [item.titulo, item.marca, item.hook, item.guion].some(valor => String(valor || '').toLocaleLowerCase('es').includes(texto)));
    const crearSeccion = ([id, nombre]) => {
      const grupoCompleto = ordenTablero.filter(item => item.estado === id && correspondeAlMes(item));
      const grupo = id === 'publicado' ? grupoCompleto : grupoCompleto.filter(item => visibles.includes(item));
      const tarjetas = grupo.map(item => {
        const url = portadas.get(item.portada_path);
        const icono = item.formato === 'carrusel' ? '▣' : item.formato === 'foto' ? '✦' : '▶';
        const detalle = [item.hook, item.guion, item.llamada_accion, item.fecha, item.portada_path].filter(Boolean).length;
        const medio = url ? (item.portada_tipo === 'video' ? `<video src="${esc(url)}#t=0.1" muted playsinline preload="metadata" aria-hidden="true"></video>` : `<img src="${esc(url)}" alt="">`) : icono;
        const fechaPrincipal = item.estado !== 'publicado' && item.fecha_grabacion ? `Grabación · ${fechaBonita(item.fecha_grabacion)}` : item.fecha ? `Publicación · ${fechaBonita(item.fecha)}` : 'Sin fecha';
        const opciones = estados.map(([valor, etiqueta]) => `<option value="${valor}" ${item.estado === valor ? 'selected' : ''}>${esc(etiqueta)}</option>`).join('');
        return `<article class="cont-kanban-tarjeta" draggable="true" tabindex="0" aria-label="${esc(item.titulo)}" data-cont-tarjeta="${esc(item.id)}"><button type="button" class="cont-fila" data-cont-editar="${esc(item.id)}"><span class="cont-fila-portada ${esc(item.formato)}">${medio}</span><span class="cont-fila-info"><strong>${esc(item.titulo)}</strong>${item.hook ? `<small>${esc(item.hook)}</small>` : ''}<span class="cont-etiquetas"><b>${esc(formatos[item.formato] || 'Contenido')}</b>${item.redes.map(r => `<i class="${esc(r)}" aria-label="${esc(redes[r] || r)}">${iconosMarca[r] || ''}</i>`).join('')}</span><span class="cont-kanban-fecha">${esc(fechaPrincipal)} · ${detalle}/5 detalles</span></span></button><label class="cont-kanban-mover"><span class="cont-sr">Cambiar estado de ${esc(item.titulo)}</span><select data-cont-cambiar-estado="${esc(item.id)}">${opciones}</select></label></article>`;
      }).join('');
      const vacio = id === 'publicado' ? 'No hay publicaciones para este mes.' : texto ? 'Sin resultados en esta etapa.' : 'No hay contenido para este mes.';
      return `<section class="cont-grupo cont-kanban-columna ${id}" data-cont-columna="${id}" aria-label="${esc(nombre)}"><div class="cont-grupo-titulo"><span>${esc(nombre)}</span><b>${grupo.length}</b></div><div class="cont-kanban-tarjetas">${tarjetas || `<p class="cont-kanban-vacio">${vacio}</p>`}</div></section>`;
    };
    const secciones = estados.filter(([id]) => id !== 'publicado').map(crearSeccion).join('');
    document.getElementById('cont-lista').innerHTML = `<div class="cont-kanban">${secciones}</div>`;
    document.getElementById('cont-publicados-lista').innerHTML = crearSeccion(estados.find(([id]) => id === 'publicado'));
    const mes = mesSeleccionado();
    document.getElementById('cont-publicados-subtitulo').textContent = /^\d{4}-\d{2}$/.test(mes) ? `${redes[red]} · ${new Intl.DateTimeFormat('es-CO', { month:'long', year:'numeric', timeZone:'UTC' }).format(new Date(mes + '-01T12:00:00Z'))}` : redes[red];
    document.getElementById('cont-telefono').classList.toggle('tiktok', red === 'tiktok');
    document.getElementById('cont-telefono').classList.toggle('instagram', red === 'instagram');
    document.getElementById('cont-tiktok-datos').hidden = red !== 'tiktok';
    document.getElementById('cont-perfil-tabs').innerHTML = red === 'tiktok' ? '<span>▦ VIDEOS</span><span>♡ ME GUSTA</span>' : '<span>▦ PUBLICACIONES</span><span>▶ REELS</span>';
    const nombre = perfiles[red].nombre.trim();
    document.getElementById('cont-perfil-nombre').textContent = nombre ? '@' + nombre.replace(/^@+/, '') : `Tu perfil de ${redes[red]}`;
    pintarSeguidoresPerfil();
    const ordenadas = publicacionesVista();
    document.getElementById('cont-perfil-cantidad').textContent = `${ordenadas.length} ${ordenadas.length === 1 ? 'publicación' : 'publicaciones'} en la vista previa`;
    document.getElementById('cont-cuadricula').innerHTML = ordenadas.length ? ordenadas.map((item, indice) => {
      const url = portadas.get(item.portada_path);
      const medio = url ? (item.portada_tipo === 'video' ? `<video src="${esc(url)}#t=0.1" muted playsinline preload="metadata" aria-hidden="true"></video>` : `<img src="${esc(url)}" alt="">`) : `<span>${esc(item.titulo)}</span>`;
      return `<article class="cont-cuadro ${esc(item.formato)}${item.estado === 'publicado' ? ' cont-cuadro-publicado' : ''}" data-cont-cuadro="${esc(item.id)}"><button type="button" class="cont-cuadro-abrir" data-cont-editar="${esc(item.id)}" aria-label="Abrir ${esc(item.titulo)}${item.estado === 'publicado' ? ' — publicado' : ''}">${medio}${item.estado === 'publicado' ? '<span class="cont-cuadro-estado">Publicado</span>' : ''}<b class="cont-cuadro-tipo">${item.formato === 'carrusel' ? '▣' : item.formato === 'foto' ? '✦' : '▶'}</b>${item.fecha ? `<small>${esc(fechaBonita(item.fecha))}</small>` : ''}</button><div class="cont-orden-controles"><button type="button" data-cont-mover="-1" data-id="${esc(item.id)}" aria-label="Mover ${esc(item.titulo)} antes" ${indice === 0 ? 'disabled' : ''}>‹</button><button type="button" class="cont-agarrar" data-cont-agarrar="${esc(item.id)}" aria-label="Arrastrar ${esc(item.titulo)}" title="Arrastrar para ordenar">⠿</button><button type="button" data-cont-mover="1" data-id="${esc(item.id)}" aria-label="Mover ${esc(item.titulo)} después" ${indice === ordenadas.length - 1 ? 'disabled' : ''}>›</button></div></article>`;
    }).join('') : '<p class="cont-cuadricula-vacia">Aquí verás tus publicaciones del perfil.</p>';
  }
  function pintarSeguidoresPerfil() {
    const valor = perfiles[red].seguidores_actuales;
    const texto = valor == null ? 'Sin registrar' : Number(valor).toLocaleString('es-CO');
    document.getElementById('cont-perfil-seguidores').textContent = `Seguidores actuales: ${texto}`;
    document.getElementById('cont-tiktok-seguidores').textContent = valor == null ? '—' : texto;
  }
  window.addEventListener('contenido:seguidores-sincronizados', event => {
    const { usuario: dueno, red: redActual, seguidores } = event.detail || {};
    if (!usuario || dueno !== usuario || !perfiles[redActual] || !Number.isSafeInteger(seguidores) || seguidores < 0) return;
    perfiles[redActual].seguidores_actuales = seguidores;
    if (redActual === red) pintarSeguidoresPerfil();
  });
  async function cargarPortadas(items) {
    const rutas = [...new Set(items.map(item => item.portada_path).filter(Boolean))];
    if (!rutas.length) return new Map();
    const { data, error } = await sb.storage.from('contenido-portadas').createSignedUrls(rutas, 86400);
    if (error) throw error;
    return new Map((data || []).filter(item => item.signedUrl && item.path).map(item => [item.path, item.signedUrl]));
  }
  async function abrir() {
    const carga = ++generacion;
    listo = false;
    ponerOcupado(false);
    aviso('Cargando contenido...');
    try {
      const sesion = await sb.auth.getSession();
      const actual = sesion.data?.session?.user?.id;
      if (!actual) throw new Error('sesion');
      usuario = actual;
      window.contenidoMetricas?.iniciar(actual);
      const [resultado, datosPerfil] = await Promise.all([
        sb.from('contenido_publicaciones').select('*').eq('usuario_id', actual).order('creado_en', { ascending: false }),
        sb.from('contenido_perfiles').select('*').eq('usuario_id', actual)
      ]);
      if (resultado.error) throw resultado.error;
      if (datosPerfil.error) throw datosPerfil.error;
      const imagenes = await cargarPortadas(resultado.data || []);
      if (carga !== generacion) return;
      publicaciones = resultado.data || [];
      perfiles = { instagram: vacioPerfil(), tiktok: vacioPerfil() };
      (datosPerfil.data || []).forEach(p => { if (perfiles[p.red]) perfiles[p.red] = { nombre: p.nombre || '', orden: p.orden || [], orden_kanban: p.orden_kanban || [], seguidores_actuales: p.seguidores_actuales ?? null }; });
      portadas = imagenes;
      listo = true;
      aviso('');
      ponerOcupado(false);
      renderizar();
    } catch (error) {
      if (carga !== generacion) return;
      usuario = null;
      publicaciones = [];
      portadas = new Map();
      perfiles = { instagram: vacioPerfil(), tiktok: vacioPerfil() };
      ponerOcupado(false);
      renderizar();
      aviso(tipoError(error), true);
    }
  }
  function revocarTemporal() {
    if (urlTemporal) URL.revokeObjectURL(urlTemporal);
    urlTemporal = null;
  }
  function cambiarPortada(url, tipo = 'imagen') {
    const video = !!url && tipo === 'video';
    imagenPortada.hidden = !url || video;
    videoPortada.hidden = !video;
    if (url && !video) imagenPortada.src = url; else imagenPortada.removeAttribute('src');
    if (video) videoPortada.src = url; else videoPortada.removeAttribute('src');
    document.getElementById('cont-quitar-portada').hidden = !url && (!portadaAnterior || quitarPortada);
  }
  function cerrar(forzar = false) {
    if (ocupado) return;
    if (modificado && !forzar) {
      errorForm('Tienes cambios sin guardar. Guárdalos o descártalos para cerrar.');
      descartar.hidden = false;
      return;
    }
    dialogo.close();
    revocarTemporal();
    archivoPortada.value = '';
    modificado = false;
    confirmar.hidden = true;
  }
  function rellenar(item) {
    idEditando = item.id;
    portadaAnterior = item.portada_path || null;
    tipoPortadaAnterior = item.portada_tipo || 'imagen';
    quitarPortada = false;
    for (const nombre of ['titulo', 'estado', 'fecha', 'fecha_grabacion', 'hook', 'guion', 'llamada_accion']) {
      formulario.elements[nombre].value = item[nombre] || '';
    }
    formulario.elements.formato.value = item.formato || 'video';
    formulario.querySelectorAll('[name=redes]').forEach(input => { input.checked = item.redes.includes(input.value); });
    if (!archivoPortada.files[0]) cambiarPortada(portadas.get(portadaAnterior), tipoPortadaAnterior);
  }
  function nuevaIdea() {
    if (!accesoValido()) return;
    idEditando = null;
    portadaAnterior = null;
    tipoPortadaAnterior = 'imagen';
    quitarPortada = false;
    confirmar.hidden = true;
    modificado = false;
    descartar.hidden = true;
    errorForm();
    revocarTemporal();
    formulario.reset();
    formulario.querySelector(`[name=redes][value=${red}]`).checked = true;
    document.getElementById('cont-dialogo-titulo').textContent = 'Nuevo plan';
    document.getElementById('cont-eliminar').hidden = true;
    cambiarPortada(null);
    dialogo.showModal();
    formulario.elements.titulo.focus();
  }
  function editar(id) {
    if (!accesoValido()) return;
    const item = publicaciones.find(p => p.id === id);
    if (!item) return;
    confirmar.hidden = true;
    modificado = false;
    descartar.hidden = true;
    errorForm();
    revocarTemporal();
    formulario.reset();
    rellenar(item);
    document.getElementById('cont-dialogo-titulo').textContent = 'Editar plan';
    document.getElementById('cont-eliminar').hidden = false;
    document.getElementById('cont-eliminar').textContent = 'Eliminar';
    dialogo.showModal();
  }
  async function guardarDetalle(event) {
    event.preventDefault();
    if (!accesoValido()) return;
    const item = idEditando ? publicaciones.find(p => p.id === idEditando) : null;
    if (idEditando && !item) return;
    const titulo = formulario.elements.titulo.value.trim();
    const seleccionadas = [...formulario.querySelectorAll('[name=redes]:checked')].map(input => input.value);
    if (!titulo || !seleccionadas.length) { errorForm(!titulo ? 'Escribe una idea.' : 'Selecciona al menos una red social.'); return; }
    const actual = usuario;
    const nueva = archivoPortada.files[0];
    let rutaNueva = null;
    ponerOcupado(true);
    errorForm();
    try {
      if (nueva) {
        const esImagen = nueva.type.startsWith('image/');
        const esVideo = ['video/mp4', 'video/webm', 'video/quicktime'].includes(nueva.type);
        if (!esImagen && !esVideo) throw new Error('Selecciona una imagen o un video MP4, MOV o WebM.');
        const archivo = esImagen ? await prepararImagenParaSubir(nueva) : nueva;
        const limite = esImagen ? 5 : 30;
        if (archivo.size > limite * 1024 * 1024) throw new Error(`El archivo debe pesar máximo ${limite} MB.`);
        rutaNueva = `${actual}/${crypto.randomUUID()}`;
        const subida = await sb.storage.from('contenido-portadas').upload(rutaNueva, archivo, { contentType: archivo.type || nueva.type, upsert: false });
        if (subida.error) throw subida.error;
      }
      const cambios = {
        titulo, redes: seleccionadas, formato: formulario.elements.formato.value,
        estado: formulario.elements.estado.value,
        fecha: formulario.elements.fecha.value || (formulario.elements.estado.value === 'publicado' && item?.estado !== 'publicado' ? fechaLocalHoy() : null),
        fecha_grabacion: formulario.elements.fecha_grabacion.value || null,
        hook: formulario.elements.hook.value.trim(), guion: formulario.elements.guion.value.trim(),
        llamada_accion: formulario.elements.llamada_accion.value.trim(),
        portada_path: rutaNueva || (quitarPortada ? null : portadaAnterior),
        portada_tipo: nueva ? (nueva.type.startsWith('video/') ? 'video' : 'imagen') : (quitarPortada ? 'imagen' : tipoPortadaAnterior),
        actualizado_en: new Date().toISOString()
      };
      const operacion = item ? sb.from('contenido_publicaciones').update(cambios).eq('id', item.id).eq('usuario_id', actual)
        : sb.from('contenido_publicaciones').insert({ ...cambios, usuario_id: actual });
      const { data, error } = await operacion.select('*').single();
      if (error || !data) throw error || new Error('No se pudo guardar el contenido.');
      publicaciones = item ? publicaciones.map(p => p.id === item.id ? data : p) : [data, ...publicaciones];
      modificado = false;
      let avisoPortada = '';
      if (rutaNueva) {
        try {
          const firma = await sb.storage.from('contenido-portadas').createSignedUrl(rutaNueva, 86400);
          if (firma.error || !firma.data?.signedUrl) throw firma.error || new Error('sin enlace');
          portadas.set(rutaNueva, firma.data.signedUrl);
        } catch { avisoPortada = 'Se guardó el contenido, pero no se pudo cargar la portada. Actualiza la vista para volver a intentar.'; }
      }
      if (portadaAnterior && portadaAnterior !== cambios.portada_path) {
        try {
          const eliminada = await sb.storage.from('contenido-portadas').remove([portadaAnterior]);
          if (!eliminada.error) portadas.delete(portadaAnterior);
        } catch { /* El contenido ya está guardado; la portada anterior puede eliminarse después. */ }
      }
      ponerOcupado(false);
      cerrar(true);
      aviso(avisoPortada, !!avisoPortada);
      renderizar();
      showToast('✅ Contenido guardado');
    } catch (error) {
      if (rutaNueva && modificado) {
        try { await sb.storage.from('contenido-portadas').remove([rutaNueva]); } catch { /* No ocultar el error original. */ }
      }
      const mensaje = error?.message || '';
      errorForm(mensaje.startsWith('Selecciona') || mensaje.startsWith('El archivo debe')
        ? mensaje : 'No se pudo guardar. Revisa la conexión y vuelve a intentar.');
      ponerOcupado(false);
    }
  }
  function pedirEliminar() {
    if (!accesoValido() || !idEditando) return;
    confirmar.hidden = false;
    document.getElementById('cont-eliminar-cancelar').focus();
  }
  function cancelarEliminar() {
    if (ocupado) return;
    confirmar.hidden = true;
    document.getElementById('cont-eliminar').focus();
  }
  async function eliminar() {
    if (!accesoValido()) return;
    const item = publicaciones.find(p => p.id === idEditando);
    if (!item) return;
    ponerOcupado(true);
    try {
      const { data, error } = await sb.from('contenido_publicaciones').delete().eq('id', item.id).eq('usuario_id', usuario).select('id').single();
      if (error || !data) throw error || new Error('No se pudo eliminar.');
      publicaciones = publicaciones.filter(p => p.id !== item.id);
      modificado = false;
      ponerOcupado(false);
      cerrar(true);
      renderizar();
      if (item.portada_path) {
        try { await sb.storage.from('contenido-portadas').remove([item.portada_path]); } catch { /* La idea ya fue eliminada. */ }
      }
    } catch (error) { confirmar.hidden = true; errorForm(error?.message || 'No se pudo eliminar.'); ponerOcupado(false); }
  }
  async function guardarPerfil(cambios, redActual = red) {
    const actual = perfiles[redActual];
    const datos = { usuario_id: usuario, red: redActual, nombre: actual.nombre, orden: actual.orden, ...cambios };
    const { error } = await sb.from('contenido_perfiles').upsert(datos, { onConflict: 'usuario_id,red' });
    if (error) throw error;
    perfiles[redActual] = { ...actual, ...cambios };
  }
  function ordenarTablero(redActual = red) {
    const posiciones = new Map((perfiles[redActual].orden_kanban || []).map((id, i) => [id, i]));
    return publicaciones.filter(item => item.redes?.includes(redActual)).slice().sort((a, b) => {
      const pa = posiciones.has(a.id) ? posiciones.get(a.id) : Infinity;
      const pb = posiciones.has(b.id) ? posiciones.get(b.id) : Infinity;
      return pa - pb || String(b.creado_en).localeCompare(String(a.creado_en)) || a.id.localeCompare(b.id);
    });
  }
  async function ordenarIdea(id, destinoId) {
    if (!accesoValido() || id === destinoId) return;
    const redActual = red;
    const todos = ordenarTablero(redActual);
    const origen = todos.findIndex(p => p.id === id);
    const destino = todos.findIndex(p => p.id === destinoId);
    if (origen < 0 || destino < 0 || todos[origen].estado !== todos[destino].estado) return;
    todos.splice(destino, 0, todos.splice(origen, 1)[0]);
    ponerOcupado(true);
    try {
      await guardarPerfil({ orden_kanban: todos.map(p => p.id) }, redActual);
      aviso('');
      renderizar();
    } catch (error) {
      const faltaColumna = error?.code === 'PGRST204' || error?.code === '42703';
      aviso(faltaColumna ? 'Para guardar el orden, primero agrega la columna de orden del tablero en Supabase.' : 'No se pudo guardar el orden. Inténtalo de nuevo.');
    } finally { ponerOcupado(false); }
  }
  async function mover(id, destino) {
    if (!accesoValido()) return;
    const visibles = publicacionesVista();
    if (destino < 0 || destino >= visibles.length || visibles[destino].id === id) return;
    const orden = ordenarPublicaciones().map(item => item.id);
    const origen = orden.indexOf(id);
    const posicionDestino = orden.indexOf(visibles[destino].id);
    if (origen < 0 || posicionDestino < 0) return;
    orden.splice(posicionDestino, 0, orden.splice(origen, 1)[0]);
    const redActual = red;
    ponerOcupado(true);
    try { await guardarPerfil({ orden }, redActual); aviso(''); renderizar(); }
    catch (error) { aviso('No se pudo guardar el orden. Inténtalo de nuevo.'); }
    finally { ponerOcupado(false); }
  }
  async function cambiarEstado(id, estado) {
    const item = publicaciones.find(publicacion => publicacion.id === id);
    if (!accesoValido() || !item || !estados.some(([valor]) => valor === estado)) { renderizar(); return; }
    if (item.estado === estado) return;
    ponerOcupado(true);
    try {
      const { data, error } = await sb.from('contenido_publicaciones')
        .update({ estado, ...(!item.fecha && estado === 'publicado' ? { fecha: fechaLocalHoy() } : {}), actualizado_en: new Date().toISOString() })
        .eq('id', id).eq('usuario_id', usuario).select('*').single();
      if (error || !data) throw error || new Error('No se pudo actualizar');
      publicaciones = publicaciones.map(publicacion => publicacion.id === id ? data : publicacion);
      aviso('');
      renderizar();
      showToast('✅ Estado actualizado');
    } catch {
      renderizar();
      aviso('No se pudo cambiar el estado. Revisa la conexión e inténtalo de nuevo.');
    } finally { ponerOcupado(false); }
  }
  vista.addEventListener('change', event => {
    const selector = event.target.closest('[data-cont-cambiar-estado]');
    if (selector) cambiarEstado(selector.dataset.contCambiarEstado, selector.value);
  });
  vista.addEventListener('dragstart', event => {
    const tarjeta = event.target.closest('[data-cont-tarjeta]');
    if (!tarjeta || !accesoValido()) return;
    arrastreKanban = tarjeta.dataset.contTarjeta;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', arrastreKanban);
    tarjeta.classList.add('cont-kanban-arrastrando');
  });
  vista.addEventListener('dragover', event => {
    const columna = event.target.closest('[data-cont-columna]');
    if (!columna || !arrastreKanban) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    vista.querySelectorAll('.cont-kanban-destino').forEach(el => el.classList.remove('cont-kanban-destino'));
    columna.classList.add('cont-kanban-destino');
  });
  vista.addEventListener('drop', event => {
    const columna = event.target.closest('[data-cont-columna]');
    if (!columna || !arrastreKanban) return;
    event.preventDefault();
    const id = arrastreKanban;
    arrastreKanban = null;
    vista.querySelectorAll('.cont-kanban-destino').forEach(el => el.classList.remove('cont-kanban-destino'));
    const destino = event.target.closest('[data-cont-tarjeta]');
    const item = publicaciones.find(p => p.id === id);
    if (item && item.estado === columna.dataset.contColumna && destino) ordenarIdea(id, destino.dataset.contTarjeta);
    else cambiarEstado(id, columna.dataset.contColumna);
  });
  vista.addEventListener('dragend', () => {
    arrastreKanban = null;
    vista.querySelectorAll('.cont-kanban-arrastrando,.cont-kanban-destino').forEach(el => el.classList.remove('cont-kanban-arrastrando', 'cont-kanban-destino'));
  });
  vista.addEventListener('click', event => {
    if (Date.now() < bloquearClickHasta && event.target.closest('[data-cont-tarjeta]')) { event.preventDefault(); event.stopImmediatePropagation(); return; }
    const btnRed = event.target.closest('[data-cont-red]');
    if (btnRed && accesoValido()) { red = btnRed.dataset.contRed; formularioPerfil.hidden = true; renderizar(); return; }
    const btnPublicados = event.target.closest('[data-cont-ver-publicados]');
    if (btnPublicados && listo) { if (!dialogoPublicados.open) dialogoPublicados.showModal(); return; }
    const btnEditar = event.target.closest('[data-cont-editar]');
    if (btnEditar) { if (dialogoPublicados.open) dialogoPublicados.close(); editar(btnEditar.dataset.contEditar); return; }
    const btnMover = event.target.closest('[data-cont-mover]');
    if (btnMover) { const lista = publicacionesVista(); mover(btnMover.dataset.id, lista.findIndex(item => item.id === btnMover.dataset.id) + Number(btnMover.dataset.contMover)); }
  });
  // Mantener presionada una tarjeta permite moverla sin impedir el desplazamiento normal.
  function limpiarArrastreTactil() {
    if (!arrastreTactil) return;
    clearTimeout(arrastreTactil.temporizador);
    if (arrastreTactil.animacion) cancelAnimationFrame(arrastreTactil.animacion);
    arrastreTactil.fantasma?.remove();
    vista.querySelectorAll('.cont-kanban-marcada,.cont-kanban-destino,.cont-kanban-arrastrando').forEach(el => el.classList.remove('cont-kanban-marcada', 'cont-kanban-destino', 'cont-kanban-arrastrando'));
    arrastreTactil = null;
  }
  function marcarDestinoTactil() {
    if (!arrastreTactil?.activo) return;
    const a = arrastreTactil;
    if (a.fantasma) a.fantasma.style.transform = `translate3d(${a.x - a.offsetX}px,${a.y - a.offsetY}px,0)`;
    vista.querySelectorAll('.cont-kanban-marcada,.cont-kanban-destino').forEach(el => el.classList.remove('cont-kanban-marcada', 'cont-kanban-destino'));
    const punto = document.elementFromPoint(a.x, a.y);
    const destino = punto?.closest('[data-cont-tarjeta]');
    const columna = punto?.closest('[data-cont-columna]');
    if (destino && destino.dataset.contTarjeta !== a.id) destino.classList.add('cont-kanban-marcada');
    else if (columna && !destino) columna.classList.add('cont-kanban-destino');
  }
  function desplazarDuranteArrastre() {
    if (!arrastreTactil?.activo) return;
    const y = arrastreTactil.y;
    const velocidad = y < 80 ? -12 : y > window.innerHeight - 80 ? 12 : 0;
    if (velocidad) { window.scrollBy(0, velocidad); marcarDestinoTactil(); }
    arrastreTactil.animacion = requestAnimationFrame(desplazarDuranteArrastre);
  }
  vista.addEventListener('touchstart', event => {
    const tarjeta = event.target.closest('[data-cont-tarjeta]');
    if (!tarjeta || event.target.closest('select') || !accesoValido() || event.touches.length !== 1) return;
    limpiarArrastreTactil();
    const t = event.touches[0];
    const rect = tarjeta.getBoundingClientRect();
    const a = arrastreTactil = { id: tarjeta.dataset.contTarjeta, touch: t.identifier, x: t.clientX, y: t.clientY, inicioX: t.clientX, inicioY: t.clientY, offsetX: t.clientX - rect.left, offsetY: t.clientY - rect.top, activo: false, tarjeta };
    a.temporizador = setTimeout(() => {
      if (arrastreTactil !== a) return;
      a.activo = true;
      a.fantasma = tarjeta.cloneNode(true);
      a.fantasma.classList.add('cont-kanban-fantasma');
      a.fantasma.setAttribute('aria-hidden', 'true');
      a.fantasma.style.width = `${rect.width}px`;
      document.body.appendChild(a.fantasma);
      tarjeta.classList.add('cont-kanban-arrastrando');
      marcarDestinoTactil();
      a.animacion = requestAnimationFrame(desplazarDuranteArrastre);
    }, 350);
  }, { passive: true });
  vista.addEventListener('touchmove', event => {
    if (!arrastreTactil) return;
    const t = [...event.touches].find(touch => touch.identifier === arrastreTactil.touch);
    if (!t) return;
    const a = arrastreTactil;
    a.x = t.clientX; a.y = t.clientY;
    if (!a.activo) {
      if (Math.hypot(a.x - a.inicioX, a.y - a.inicioY) > 10) limpiarArrastreTactil();
      return;
    }
    event.preventDefault();
    marcarDestinoTactil();
  }, { passive: false });
  function finalizarToqueIdea(event) {
    if (!arrastreTactil) return;
    const t = [...event.changedTouches].find(touch => touch.identifier === arrastreTactil.touch);
    if (!t) return;
    const { id, activo } = arrastreTactil;
    if (!activo || event.type === 'touchcancel') { limpiarArrastreTactil(); return; }
    event.preventDefault();
    bloquearClickHasta = Date.now() + 500;
    const punto = document.elementFromPoint(t.clientX, t.clientY);
    const destino = punto?.closest('[data-cont-tarjeta]');
    const columna = punto?.closest('[data-cont-columna]');
    limpiarArrastreTactil();
    const item = publicaciones.find(p => p.id === id);
    if (!item || !columna) return;
    if (item.estado === columna.dataset.contColumna && destino) ordenarIdea(id, destino.dataset.contTarjeta);
    else if (item.estado !== columna.dataset.contColumna) cambiarEstado(id, columna.dataset.contColumna);
  }
  vista.addEventListener('touchend', finalizarToqueIdea, { passive: false });
  vista.addEventListener('touchcancel', finalizarToqueIdea, { passive: false });
  vista.addEventListener('contextmenu', event => { if (event.target.closest('[data-cont-tarjeta]')) event.preventDefault(); });
  vista.addEventListener('keydown', event => {
    const tarjeta = event.target.closest('[data-cont-tarjeta]');
    if (!tarjeta || event.target !== tarjeta || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    const item = publicaciones.find(p => p.id === tarjeta.dataset.contTarjeta);
    if (!item) return;
    const etapa = ordenarTablero().filter(p => p.estado === item.estado);
    const indice = etapa.findIndex(p => p.id === item.id);
    const destino = etapa[indice + (event.key === 'ArrowUp' ? -1 : 1)];
    if (destino) { event.preventDefault(); ordenarIdea(item.id, destino.id); }
  });
  vista.addEventListener('pointerdown', event => {
    const asa = event.target.closest('[data-cont-agarrar]');
    if (!asa || !accesoValido() || !event.isPrimary || event.button !== 0) return;
    arrastre = { id: asa.dataset.contAgarrar, pointer: event.pointerId, inicioX: event.clientX, inicioY: event.clientY, movido: false };
    asa.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  vista.addEventListener('pointermove', event => {
    if (!arrastre || event.pointerId !== arrastre.pointer) return;
    if (Math.hypot(event.clientX - arrastre.inicioX, event.clientY - arrastre.inicioY) > 8) arrastre.movido = true;
    vista.querySelectorAll('.cont-arrastre-destino').forEach(el => el.classList.remove('cont-arrastre-destino'));
    if (arrastre.movido) document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-cont-cuadro]')?.classList.add('cont-arrastre-destino');
  });
  function finalizarArrastre(event) {
    if (!arrastre || event.pointerId !== arrastre.pointer) return;
    const destino = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-cont-cuadro]')?.dataset.contCuadro;
    const id = arrastre.id;
    const movido = arrastre.movido;
    arrastre = null;
    vista.querySelectorAll('.cont-arrastre-destino').forEach(el => el.classList.remove('cont-arrastre-destino'));
    if (event.type !== 'pointercancel' && movido && destino) mover(id, publicacionesVista().findIndex(item => item.id === destino));
  }
  vista.addEventListener('pointerup', finalizarArrastre);
  vista.addEventListener('pointercancel', finalizarArrastre);
  window.addEventListener('contenido:mes-cambiado', () => { if (listo) renderizar(); });
  document.getElementById('cont-publicados-cerrar').addEventListener('click', () => dialogoPublicados.close());
  document.getElementById('cont-nueva').addEventListener('click', nuevaIdea);
  buscar.addEventListener('input', renderizar);
  formulario.addEventListener('submit', guardarDetalle);
  formulario.addEventListener('input', event => {
    modificado = true;
  });
  formulario.addEventListener('change', () => { modificado = true; });
  archivoPortada.addEventListener('change', () => {
    revocarTemporal();
    if (archivoPortada.files[0]) {
      urlTemporal = URL.createObjectURL(archivoPortada.files[0]);
      quitarPortada = false;
      cambiarPortada(urlTemporal, archivoPortada.files[0].type.startsWith('video/') ? 'video' : 'imagen');
    }
  });
  document.getElementById('cont-quitar-portada').addEventListener('click', () => { archivoPortada.value = ''; revocarTemporal(); quitarPortada = true; modificado = true; cambiarPortada(null); });
  document.getElementById('cont-cerrar').addEventListener('click', () => cerrar());
  document.getElementById('cont-cancelar').addEventListener('click', () => cerrar());
  descartar.addEventListener('click', () => cerrar(true));
  dialogo.addEventListener('cancel', event => { event.preventDefault(); if (!confirmar.hidden) cancelarEliminar(); else cerrar(); });
  document.getElementById('cont-eliminar').addEventListener('click', pedirEliminar);
  document.getElementById('cont-eliminar-cancelar').addEventListener('click', cancelarEliminar);
  document.getElementById('cont-eliminar-confirmar').addEventListener('click', eliminar);
  document.getElementById('cont-reintentar').addEventListener('click', abrir);
  document.getElementById('cont-editar-perfil').addEventListener('click', () => {
    if (!accesoValido()) return;
    formularioPerfil.hidden = false;
    document.getElementById('cont-perfil-input').value = perfiles[red].nombre.replace(/^@+/, '');
    document.getElementById('cont-perfil-seguidores-input').value = perfiles[red].seguidores_actuales ?? '';
    document.getElementById('cont-perfil-error').hidden = true;
    document.getElementById('cont-perfil-input').focus();
  });
  document.getElementById('cont-cancelar-perfil').addEventListener('click', () => { formularioPerfil.hidden = true; });
  formularioPerfil.addEventListener('submit', async event => {
    event.preventDefault();
    if (!accesoValido()) return;
    const redActual = red;
    const nombre = document.getElementById('cont-perfil-input').value.trim().replace(/^@+/, '');
    const campo = document.getElementById('cont-perfil-seguidores-input');
    const errorPerfil = document.getElementById('cont-perfil-error');
    if (!campo.reportValidity()) return;
    const seguidores = campo.value === '' ? null : Number(campo.value);
    if (seguidores !== null && (!Number.isSafeInteger(seguidores) || seguidores < 0 || seguidores > 1000000000)) return;
    const cambios = { nombre };
    if (seguidores !== perfiles[redActual].seguidores_actuales) cambios.seguidores_actuales = seguidores;
    errorPerfil.hidden = true;
    ponerOcupado(true);
    try { await guardarPerfil(cambios, redActual); formularioPerfil.hidden = true; aviso(''); renderizar(); }
    catch (error) {
      errorPerfil.hidden = false;
      errorPerfil.textContent = ['PGRST204','42703'].includes(error?.code) ? 'Falta activar los seguidores actuales en Supabase.' : 'No se pudo guardar el perfil. Inténtalo de nuevo.';
    } finally { ponerOcupado(false); }
  });
  ponerOcupado(false);
  return { abrir };
})();
