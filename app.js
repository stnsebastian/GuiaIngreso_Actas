(() => {
  'use strict';

  const STORAGE_KEY = 'bicrim_san_javier_guia_detenido_v2';
  const SIG_STORAGE_KEY = 'bicrim_san_javier_guia_firma_v2';
  const HISTORY_STORAGE_KEY = 'bicrim_san_javier_guia_historial_v1';
  const UNIT_TITLE_STORAGE_KEY = 'bicrim_san_javier_unidad_titulo_v1';
  const OFICIALES_GUARDIA_LIST_KEY = 'bicrim_san_javier_oficiales_guardia_v2';
  const DEFAULT_UNIT_TITLE = 'Brigada de Investigación Criminal San Javier';

  const DEFAULT_OFICIALES_GUARDIA = [
    { grado: 'Subprefecto', nombre: 'Rodrigo ACUÑA VALERIA' },
    { grado: 'Subprefecto', nombre: 'Daniel DURAN ALAMOS' },
    { grado: 'Comisario', nombre: 'JORGE PRIETO CANCINO' },
    { grado: 'Comisaria', nombre: 'MARIBEL VERGARA ARAVENA' },
    { grado: 'Comisario', nombre: 'CARLOS TORRES VERGARA' },
    { grado: 'Comisaria', nombre: 'CAROLINA CIFUENTES CIFUENTES' },
    { grado: 'Subcomisaria', nombre: 'ROCIO SOTO CIFUENTES' },
    { grado: 'Subcomisario', nombre: 'MATIAS NOVOA SOTO' },
    { grado: 'Subcomisario', nombre: 'MARCELO PÉREZ ALARCON' },
    { grado: 'Subcomisario', nombre: 'ALVARO DÍAZ POBLETE' },
    { grado: 'Subcomisario', nombre: 'ALDO MORALES PEÑALOZA' },
    { grado: 'Subcomisario', nombre: 'CAMILO SANCHEZ OÑAT' },
    { grado: 'Subcomisario', nombre: 'ARTURO ACUÑA ABARZÚA' },
    { grado: 'Inspector', nombre: 'JUAN ROJAS GONZÁLEZ' },
    { grado: 'Inspector', nombre: 'JOSE CASTRO OPAZO' },
    { grado: 'Inspectora', nombre: 'CAMILA TAPIA ARAYA' },
    { grado: 'Agente Policial', nombre: 'Jorge PINO ÁVILA' },
    { grado: 'Agente Policial', nombre: 'BRIAN SANCHEZ VALDERRAMA' }
  ];
  const DEFAULT_OFICIAL_GUARDIA_INDEX = 16; // Agente Policial Jorge PINO ÁVILA (por defecto / suscrito)
  const ACTA_BRIDGE_STORAGE_KEY = 'guia_ingreso_detenido_actual';
  const ACTA_BRIDGE_HISTORY_KEY = 'ingresos_detenidos';
  const ACTA_BRIDGE_CHANNEL = 'pdi_ingreso_detenido';
  const ACTA_URL_PATH = '../acta-derechos-arrestado/index.html';

  const MONTHS_ES = [
    'ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO',
    'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'
  ];

  const MONTHS_SHORT_ES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

  const FIELD_IDS = [
    'tipoIngreso',
    'infopol', 'remisoria', 'ordenEgreso',
    'fechaDia', 'fechaMes', 'fechaAnio',
    'horaHH', 'horaMM',
    'nombresApellidos', 'nombresSupuesto', 'apodos', 'nacionalidad', 'nacionalidadOtro',
    'lugarNacimiento', 'nacDia', 'nacMes', 'nacAnio', 'edad',
    'nombrePadre', 'nombreMadre',
    'cedulaIdentidad', 'escolaridad', 'escolaridadOtro', 'prontuarioPenal', 'prontuarioDetalle',
    'profesionOficio', 'lugarTrabajo', 'estadoCivil', 'estadoCivilOtro',
    'nombreConyuge', 'nombreConviviente',
    'domicilio', 'comuna', 'comunaOtro', 'fono',
    'detenidoPor', 'ruc', 'rit', 'rol', 'fechaOrden',
    'tribunal', 'tribunalOtro', 'deudaAlimentos', 'lugarDetencion',
    'oficialAprehensor', 'asetecTipo', 'asetec', 'avisaA',
    'destinoTraslado', 'destinoTrasladoOtro', 'antecedentesInforme',
    'oficialGuardia'
  ];

  // DOM References
  const form = document.getElementById('guiaForm');
  const tipoIngresoEl = document.getElementById('tipoIngreso');
  const oficialGuardiaEl = document.getElementById('oficialGuardia');
  const btnManageOficialesGuardia = document.getElementById('btnManageOficialesGuardia');
  const oficialesGuardiaModal = document.getElementById('oficialesGuardiaModal');
  const newOficialGuardiaGrado = document.getElementById('newOficialGuardiaGrado');
  const newOficialGuardiaNombre = document.getElementById('newOficialGuardiaNombre');
  const btnAddOficialGuardia = document.getElementById('btnAddOficialGuardia');
  const btnResetOficialesGuardia = document.getElementById('btnResetOficialesGuardia');
  const oficialesGuardiaList = document.getElementById('oficialesGuardiaList');
  const sec2TitleEl = document.getElementById('sec2Title');
  const fieldDeudaAlimentos = document.getElementById('fieldDeudaAlimentos');
  const informeArrestadoModal = document.getElementById('informeArrestadoModal');
  const waInformePreview = document.getElementById('waInformePreview');
  const btnSendWaInformeModal = document.getElementById('btnSendWaInformeModal');
  const reporteDetenidoModal = document.getElementById('reporteDetenidoModal');
  const waReporteDetenidoPreview = document.getElementById('waReporteDetenidoPreview');
  const btnSendWaReporteDetenidoModal = document.getElementById('btnSendWaReporteDetenidoModal');
  const prontuarioPenalEl = document.getElementById('prontuarioPenal');
  const prontuarioDetalleEl = document.getElementById('prontuarioDetalle');
  const asetecTipoEl = document.getElementById('asetecTipo');
  const asetecEl = document.getElementById('asetec');
  const saveStatus = document.getElementById('saveStatus');

  const btnNow = document.getElementById('btnNow');
  const btnClear = document.getElementById('btnClear');
  const btnInstall = document.getElementById('btnInstall');
  const btnHistory = document.getElementById('btnHistory');
  const btnSaveHistory = document.getElementById('btnSaveHistory');
  const btnSaveFromHistory = document.getElementById('btnSaveFromHistory');
  const btnImportJson = document.getElementById('btnImportJson');
  const btnExportAllJson = document.getElementById('btnExportAllJson');
  const importJsonInput = document.getElementById('importJsonInput');
  const historyBadge = document.getElementById('historyBadge');
  const historySearch = document.getElementById('historySearch');
  const historyList = document.getElementById('historyList');

  const btnPreview = document.getElementById('btnPreview');
  const btnActasMenu = document.getElementById('btnActasMenu');
  const btnWhatsAppMenu = document.getElementById('btnWhatsAppMenu');
  const btnPreviewWa = document.getElementById('btnPreviewWa');

  const btnSharePdfModal = document.getElementById('btnSharePdfModal');
  const btnShareImage = document.getElementById('btnShareImage');
  const btnDownloadPdf = document.getElementById('btnDownloadPdf');
  const btnSendWaText = document.getElementById('btnSendWaText');
  const btnCopyText = document.getElementById('btnCopyText');
  const btnPrintPdf = document.getElementById('btnPrintPdf');
  const btnClearSig = document.getElementById('btnClearSig');

  const sigCanvas = document.getElementById('signatureCanvas');
  const sigCtx = sigCanvas.getContext('2d');
  const sigPlaceholder = document.getElementById('sigPlaceholder');

  const shareModal = document.getElementById('shareModal');
  const historyModal = document.getElementById('historyModal');
  const previewModal = document.getElementById('previewModal');
  const previewCanvasImg = document.getElementById('previewCanvasImg');
  const previewTextContent = document.getElementById('previewTextContent');
  const printDocument = document.getElementById('printDocument');
  const toastEl = document.getElementById('toast');

  let deferredInstallPrompt = null;
  let hasSignature = false;
  let isDrawing = false;
  let saveTimer = null;
  let toastTimer = null;
  let activeRecordId = null;

  // ==================== UTILIDADES ====================
  function toUpper(str) {
    return (str || '').toString().toLocaleUpperCase('es-CL');
  }

  function cleanVal(str) {
    return toUpper(str).trim();
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function escapeHtml(text) {
    return (text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg, duration = 2700) {
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, duration);
  }

  function getUnitTitle() {
    try {
      const saved = (localStorage.getItem(UNIT_TITLE_STORAGE_KEY) || '').trim();
      return saved || DEFAULT_UNIT_TITLE;
    } catch (_) {
      return DEFAULT_UNIT_TITLE;
    }
  }

  function applyUnitTitleEverywhere(titleRaw) {
    const title = (titleRaw || '').trim() || DEFAULT_UNIT_TITLE;
    const brandTitleEl = document.getElementById('brandUnitTitle');
    if (brandTitleEl) brandTitleEl.textContent = title;

    ['actaUnitHeader', 'saludUnitHeader', 'entregaUnitHeader', 'intimUnidadHeader', 'vestUnidadHeader'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = title;
    });

    document.title = `Guía de Ingreso de Detenido / Arrestado | ${title}`;
  }

  function initBrandUnitEditor() {
    const viewRow = document.getElementById('brandUnitView');
    const editRow = document.getElementById('brandUnitEdit');
    const titleEl = document.getElementById('brandUnitTitle');
    const inputEl = document.getElementById('brandUnitInput');
    const btnEdit = document.getElementById('btnEditBrandUnit');
    const btnSave = document.getElementById('btnSaveBrandUnit');
    const btnCancel = document.getElementById('btnCancelBrandUnit');

    applyUnitTitleEverywhere(getUnitTitle());
    if (!viewRow || !editRow || !titleEl || !inputEl || !btnEdit) return;

    function openEdit() {
      inputEl.value = getUnitTitle();
      viewRow.classList.add('hidden');
      editRow.classList.remove('hidden');
      inputEl.focus();
      inputEl.select();
    }

    function closeEdit() {
      editRow.classList.add('hidden');
      viewRow.classList.remove('hidden');
    }

    function commitEdit() {
      const next = (inputEl.value || '').trim();
      const finalTitle = next || DEFAULT_UNIT_TITLE;
      try {
        if (finalTitle === DEFAULT_UNIT_TITLE) {
          localStorage.removeItem(UNIT_TITLE_STORAGE_KEY);
        } else {
          localStorage.setItem(UNIT_TITLE_STORAGE_KEY, finalTitle);
        }
      } catch (_) {}
      applyUnitTitleEverywhere(finalTitle);
      closeEdit();
      showToast(next ? 'Título de unidad actualizado y fijado' : 'Título restaurado por defecto');
    }

    btnEdit.addEventListener('click', openEdit);
    btnSave?.addEventListener('click', commitEdit);
    btnCancel?.addEventListener('click', closeEdit);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitEdit();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeEdit();
      }
    });
  }

  // ==================== OFICIAL DE GUARDIA (SOLO REGISTRO INTERNO) ====================
  function formatOficialGuardiaLabel(item) {
    if (!item) return '';
    if (typeof item === 'string') return item.trim();
    const g = (item.grado || '').trim();
    const n = (item.nombre || '').trim();
    return [g, n].filter(Boolean).join(' ');
  }

  function getDefaultOficialGuardiaLabel() {
    const def = DEFAULT_OFICIALES_GUARDIA[DEFAULT_OFICIAL_GUARDIA_INDEX];
    return formatOficialGuardiaLabel(def);
  }

  function normalizeOficialEntry(raw) {
    if (!raw) return null;
    if (typeof raw === 'string') {
      const txt = raw.trim();
      return txt ? { grado: '', nombre: txt } : null;
    }
    if (typeof raw === 'object') {
      const grado = String(raw.grado || '').trim();
      const nombre = String(raw.nombre || '').trim();
      if (!grado && !nombre) return null;
      return { grado, nombre };
    }
    return null;
  }

  function getOficialesGuardiaList() {
    try {
      const raw = localStorage.getItem(OFICIALES_GUARDIA_LIST_KEY);
      if (!raw) {
        return DEFAULT_OFICIALES_GUARDIA.map((o) => ({ ...o }));
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return DEFAULT_OFICIALES_GUARDIA.map((o) => ({ ...o }));
      }
      return parsed.map(normalizeOficialEntry).filter(Boolean);
    } catch (_) {
      return DEFAULT_OFICIALES_GUARDIA.map((o) => ({ ...o }));
    }
  }

  function setOficialesGuardiaList(list) {
    try {
      localStorage.setItem(OFICIALES_GUARDIA_LIST_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  let editingOficialGuardiaIdx = -1;

  function renderOficialGuardiaSelect(preferredVal = undefined) {
    if (!oficialGuardiaEl) return;
    const rawCurrent = preferredVal !== undefined
      ? String(preferredVal || '').trim()
      : String(oficialGuardiaEl.value || '').trim();
    const list = getOficialesGuardiaList();
    const labels = list.map(formatOficialGuardiaLabel).filter(Boolean);

    // Coincidencia insensible a mayúsculas con el listado guardado
    let matchedValue = '';
    if (rawCurrent) {
      const targetUpper = cleanVal(rawCurrent);
      const found = labels.find((lbl) => cleanVal(lbl) === targetUpper);
      matchedValue = found || rawCurrent;
    }

    const options = [...labels];
    if (matchedValue && !options.includes(matchedValue)) {
      options.unshift(matchedValue);
    }

    oficialGuardiaEl.innerHTML = '';
    const emptyOpt = document.createElement('option');
    emptyOpt.value = '';
    emptyOpt.textContent = 'SELECCIONAR FUNCIONARIO';
    oficialGuardiaEl.appendChild(emptyOpt);

    options.forEach((label) => {
      const opt = document.createElement('option');
      opt.value = label;
      opt.textContent = label;
      oficialGuardiaEl.appendChild(opt);
    });

    oficialGuardiaEl.value = matchedValue || '';
  }

  function renderOficialesGuardiaModalList() {
    if (!oficialesGuardiaList) return;
    const list = getOficialesGuardiaList();
    const currentUpper = cleanVal(oficialGuardiaEl?.value);

    if (!list.length) {
      oficialesGuardiaList.innerHTML = '<div class="guardia-empty">No hay funcionarios en la lista.<br/>Agrega uno arriba o presiona <strong>Restaurar listado oficial (18)</strong>.</div>';
      return;
    }

    oficialesGuardiaList.innerHTML = list.map((item, idx) => {
      const fullLabel = formatOficialGuardiaLabel(item);
      const isSelected = currentUpper && cleanVal(fullLabel) === currentUpper;

      if (editingOficialGuardiaIdx === idx) {
        return `
          <div class="guardia-item is-editing" data-guardia-row="${idx}">
            <div class="guardia-edit-fields">
              <input type="text" class="g-ed-grado" id="editGuardiaGrado_${idx}" value="${escapeHtml(item.grado)}" placeholder="Grado" />
              <input type="text" class="g-ed-nombre" id="editGuardiaNombre_${idx}" value="${escapeHtml(item.nombre)}" placeholder="Nombre y Apellidos" />
            </div>
            <div class="guardia-item-actions">
              <button type="button" class="guardia-item-save" data-guardia-save="${idx}" title="Guardar cambios" aria-label="Guardar">✓</button>
              <button type="button" class="guardia-item-cancel" data-guardia-cancel="${idx}" title="Cancelar" aria-label="Cancelar">✕</button>
            </div>
          </div>
        `;
      }

      return `
        <div class="guardia-item ${isSelected ? 'is-selected' : ''}" data-guardia-row="${idx}">
          <div class="guardia-item-main" data-guardia-pick="${idx}" title="Tocar para seleccionar como Oficial de Guardia">
            <span class="guardia-item-num">${idx + 1}.</span>
            ${item.grado ? `<span class="guardia-item-grado">${escapeHtml(item.grado)}</span>` : ''}
            <span class="guardia-item-name">${escapeHtml(item.nombre)}</span>
          </div>
          <div class="guardia-item-actions">
            <button type="button" class="guardia-item-edit" data-guardia-edit="${idx}" title="Editar grado y nombre" aria-label="Editar">✎</button>
            <button type="button" class="guardia-item-del" data-guardia-del="${idx}" title="Quitar de la lista" aria-label="Quitar">✕</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function initOficialesGuardiaManager() {
    renderOficialGuardiaSelect(getDefaultOficialGuardiaLabel());

    btnManageOficialesGuardia?.addEventListener('click', () => {
      editingOficialGuardiaIdx = -1;
      renderOficialesGuardiaModalList();
      if (oficialesGuardiaModal) {
        openModal(oficialesGuardiaModal);
      }
    });

    function addFuncionarioFromInput() {
      const grado = String(newOficialGuardiaGrado?.value || '').trim();
      const nombre = String(newOficialGuardiaNombre?.value || '').trim();
      if (!grado && !nombre) {
        newOficialGuardiaGrado?.focus();
        return;
      }
      const entry = { grado, nombre };
      const label = formatOficialGuardiaLabel(entry);
      const list = getOficialesGuardiaList();
      const exists = list.some((it) => cleanVal(formatOficialGuardiaLabel(it)) === cleanVal(label));
      if (!exists) {
        list.push(entry);
        setOficialesGuardiaList(list);
      }
      if (newOficialGuardiaGrado) newOficialGuardiaGrado.value = '';
      if (newOficialGuardiaNombre) newOficialGuardiaNombre.value = '';
      editingOficialGuardiaIdx = -1;
      renderOficialGuardiaSelect(label);
      renderOficialesGuardiaModalList();
      saveFormToStorage();
      showToast(`Funcionario agregado: ${label}`);
      newOficialGuardiaGrado?.focus();
    }

    [newOficialGuardiaGrado, newOficialGuardiaNombre].forEach((inp) => {
      inp?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addFuncionarioFromInput();
        }
      });
    });
    btnAddOficialGuardia?.addEventListener('click', addFuncionarioFromInput);

    btnResetOficialesGuardia?.addEventListener('click', () => {
      if (!window.confirm('¿Restaurar el listado oficial de los 18 funcionarios?')) return;
      const fresh = DEFAULT_OFICIALES_GUARDIA.map((o) => ({ ...o }));
      setOficialesGuardiaList(fresh);
      editingOficialGuardiaIdx = -1;
      renderOficialGuardiaSelect(getDefaultOficialGuardiaLabel());
      renderOficialesGuardiaModalList();
      saveFormToStorage();
      showToast('Listado oficial de funcionarios restaurado');
    });

    function saveRowEdit(idx) {
      const list = getOficialesGuardiaList();
      if (idx < 0 || idx >= list.length) return;
      const oldLabel = formatOficialGuardiaLabel(list[idx]);
      const gEl = document.getElementById(`editGuardiaGrado_${idx}`);
      const nEl = document.getElementById(`editGuardiaNombre_${idx}`);
      const grado = String(gEl?.value || '').trim();
      const nombre = String(nEl?.value || '').trim();
      if (!grado && !nombre) {
        showToast('Ingresa al menos grado o nombre');
        return;
      }
      const wasSelected = cleanVal(oficialGuardiaEl?.value) === cleanVal(oldLabel);
      list[idx] = { grado, nombre };
      setOficialesGuardiaList(list);
      const newLabel = formatOficialGuardiaLabel(list[idx]);
      editingOficialGuardiaIdx = -1;
      renderOficialGuardiaSelect(wasSelected ? newLabel : oficialGuardiaEl?.value);
      renderOficialesGuardiaModalList();
      saveFormToStorage();
      showToast('Funcionario actualizado');
    }

    oficialesGuardiaList?.addEventListener('keydown', (e) => {
      if (editingOficialGuardiaIdx < 0) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        saveRowEdit(editingOficialGuardiaIdx);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        editingOficialGuardiaIdx = -1;
        renderOficialesGuardiaModalList();
      }
    });

    oficialesGuardiaList?.addEventListener('click', (e) => {
      const saveBtn = e.target.closest('[data-guardia-save]');
      if (saveBtn) {
        saveRowEdit(parseInt(saveBtn.getAttribute('data-guardia-save'), 10));
        return;
      }
      const cancelBtn = e.target.closest('[data-guardia-cancel]');
      if (cancelBtn) {
        editingOficialGuardiaIdx = -1;
        renderOficialesGuardiaModalList();
        return;
      }
      const editBtn = e.target.closest('[data-guardia-edit]');
      if (editBtn) {
        const idx = parseInt(editBtn.getAttribute('data-guardia-edit'), 10);
        editingOficialGuardiaIdx = idx;
        renderOficialesGuardiaModalList();
        const gInp = document.getElementById(`editGuardiaGrado_${idx}`);
        gInp?.focus();
        gInp?.select();
        return;
      }
      const delBtn = e.target.closest('[data-guardia-del]');
      if (delBtn) {
        const idx = parseInt(delBtn.getAttribute('data-guardia-del'), 10);
        const list = getOficialesGuardiaList();
        if (idx >= 0 && idx < list.length) {
          const removedLabel = formatOficialGuardiaLabel(list.splice(idx, 1)[0]);
          setOficialesGuardiaList(list);
          editingOficialGuardiaIdx = -1;
          const nextVal = cleanVal(oficialGuardiaEl?.value) === cleanVal(removedLabel) ? '' : oficialGuardiaEl?.value;
          renderOficialGuardiaSelect(nextVal);
          renderOficialesGuardiaModalList();
          saveFormToStorage();
          showToast('Funcionario eliminado de la lista');
        }
        return;
      }
      const pickEl = e.target.closest('[data-guardia-pick]');
      if (pickEl) {
        const idx = parseInt(pickEl.getAttribute('data-guardia-pick'), 10);
        const list = getOficialesGuardiaList();
        if (idx >= 0 && idx < list.length) {
          const picked = formatOficialGuardiaLabel(list[idx]);
          renderOficialGuardiaSelect(picked);
          saveFormToStorage();
          closeModal(oficialesGuardiaModal);
          showToast(`Oficial de Guardia: ${picked}`);
        }
      }
    });
  }

  function updateSaveStatus(text) {
    if (!saveStatus) return;
    saveStatus.innerHTML = `<span class="dot"></span> ${escapeHtml(text)}`;
  }

  function getTipoIngreso(data) {
    const t = cleanVal(data?.tipoIngreso || tipoIngresoEl?.value || 'DETENIDO');
    return t === 'ARRESTADO' ? 'ARRESTADO' : 'DETENIDO';
  }

  function syncAnexosByTipo(tipoRaw) {
    const tipo = cleanVal(tipoRaw || tipoIngresoEl?.value || 'DETENIDO');
    const isDetenido = tipo !== 'ARRESTADO';
    const elDerechos = document.getElementById('actaAnexo');
    const elSalud = document.getElementById('saludAnexo');
    const elVest = document.getElementById('vestAnexoNum');
    const elIntim = document.getElementById('intimAnexo');

    if (isDetenido) {
      // Cuando es DETENIDO, los números de Anexo Nº quedan en blanco
      if (elDerechos && cleanVal(elDerechos.textContent) === '01') elDerechos.textContent = '';
      if (elSalud && cleanVal(elSalud.textContent) === '02') elSalud.textContent = '';
      if (elVest && cleanVal(elVest.textContent) === '03') elVest.textContent = '';
      if (elIntim && cleanVal(elIntim.textContent) === '01') elIntim.textContent = '';
    } else {
      // Cuando es ARRESTADO, se precargan editables 01, 02 y 03
      if (elDerechos && !cleanVal(elDerechos.textContent)) elDerechos.textContent = '01';
      if (elSalud && !cleanVal(elSalud.textContent)) elSalud.textContent = '02';
      if (elVest && !cleanVal(elVest.textContent)) elVest.textContent = '03';
    }
  }

  function syncTipoIngresoUI() {
    const tipo = getTipoIngreso();
    const isArrestado = tipo === 'ARRESTADO';
    if (sec2TitleEl) {
      sec2TitleEl.textContent = isArrestado
        ? '2. Identificación del Arrestado'
        : '2. Identificación del Detenido';
    }
    if (fieldDeudaAlimentos) {
      fieldDeudaAlimentos.classList.toggle('hidden', !isArrestado);
    }
    if (btnSendWaInformeModal) {
      btnSendWaInformeModal.classList.toggle('hidden', !isArrestado);
    }
    if (btnSendWaReporteDetenidoModal) {
      btnSendWaReporteDetenidoModal.classList.toggle('hidden', isArrestado);
    }
    const btnIntim = document.getElementById('btnOpenActaIntimacion');
    if (btnIntim) {
      btnIntim.classList.toggle('hidden', isArrestado);
    }
    syncAnexosByTipo(tipo);
  }

  const CODIGO_OPTIONS = ['731', 'RETACO', 'REORPE', 'OTRO'];

  function syncCodigoDetalleUI(selectEl, detailEl, focusDetail = false) {
    if (!selectEl || !detailEl) return;
    const val = cleanVal(selectEl.value);
    const needsDetail = val === 'RETACO' || val === 'REORPE' || val === 'OTRO';
    const isRed = val === 'REORPE';

    detailEl.classList.toggle('hidden', !needsDetail);
    selectEl.classList.toggle('full-w', !needsDetail);
    selectEl.classList.toggle('is-reorpe', isRed);
    detailEl.classList.toggle('is-reorpe', isRed);

    if (needsDetail) {
      if (val === 'RETACO') detailEl.placeholder = 'DETALLE RETACO...';
      else if (val === 'REORPE') detailEl.placeholder = 'DETALLE REORPE...';
      else detailEl.placeholder = 'ESPECIFICAR OTRO...';
      if (focusDetail) detailEl.focus();
    } else {
      detailEl.value = '';
    }
  }

  function syncProntuarioUI(focusDetail = false) {
    syncCodigoDetalleUI(prontuarioPenalEl, prontuarioDetalleEl, focusDetail);
  }

  function syncAsetecUI(focusDetail = false) {
    syncCodigoDetalleUI(asetecTipoEl, asetecEl, focusDetail);
  }

  const SELECT_OTRO_PAIRS = [
    ['nacionalidad', 'nacionalidadOtro'],
    ['escolaridad', 'escolaridadOtro'],
    ['estadoCivil', 'estadoCivilOtro'],
    ['comuna', 'comunaOtro'],
    ['tribunal', 'tribunalOtro'],
    ['destinoTraslado', 'destinoTrasladoOtro']
  ];

  function syncSelectOtroUI(selectId, otroId, focusOtro = false) {
    const sel = document.getElementById(selectId);
    const otro = document.getElementById(otroId);
    if (!sel || !otro) return;
    const selVal = cleanVal(sel.value);
    const isOrdenEgreso = selectId === 'destinoTraslado' && selVal === 'DEJADO EN LIBERTAD, ORDEN DE EGRESO N°';
    const showOtro = selVal === 'OTRO' || isOrdenEgreso;
    const row = sel.closest('.prontuario-row');
    if (row) row.classList.toggle('is-orden-egreso', isOrdenEgreso);
    otro.classList.toggle('hidden', !showOtro);
    sel.classList.toggle('full-w', !showOtro);
    if (showOtro) {
      if (selectId === 'destinoTraslado') {
        otro.placeholder = isOrdenEgreso ? 'N°' : 'ESPECIFICAR DESTINO...';
      }
      if (focusOtro) otro.focus();
    } else {
      otro.value = '';
    }
  }

  function syncAllSelectOtroUI() {
    SELECT_OTRO_PAIRS.forEach(([selId, otroId]) => syncSelectOtroUI(selId, otroId, false));
  }

  function buildCodigoDetalleText(tipoRaw, detRaw) {
    const tipo = cleanVal(tipoRaw);
    const det = cleanVal(detRaw);
    if (tipo === 'RETACO') return det ? `RETACO ${det}` : 'RETACO';
    if (tipo === 'REORPE') return det ? `REORPE ${det}` : 'REORPE';
    if (tipo === 'OTRO') return det ? det : 'OTRO';
    if (tipo === '731') return '731';
    return tipo || det;
  }

  function buildProntuarioText(d) {
    return buildCodigoDetalleText(d?.prontuarioPenal, d?.prontuarioDetalle);
  }

  function buildAsetecText(d) {
    return buildCodigoDetalleText(d?.asetecTipo, d?.asetec);
  }

  function isReorpe(val) {
    return cleanVal(val) === 'REORPE';
  }

  function formatRutValue(raw) {
    const upper = toUpper(raw);
    const trimmed = upper.trim();
    if (!trimmed) return '';

    // Si contiene letras distintas de K (ej: PASAPORTE, INDOCUMENTADO), mantener texto en mayúsculas
    if (/[A-JL-ZÑ]/.test(trimmed)) {
      return upper;
    }

    // Limpiar puntos, guiones y espacios; dejar solo dígitos y K al final
    const cleaned = trimmed.replace(/[^0-9K]/g, '');
    if (!cleaned) return '';

    // Evitar K en medio del cuerpo: solo permitir K como dígito verificador final
    const digitsOnly = cleaned.replace(/K/g, '');
    const endsWithK = cleaned.endsWith('K');
    const normalized = (endsWithK ? `${digitsOnly.slice(0, 8)}K` : digitsOnly.slice(0, 9));

    if (normalized.length <= 1) return normalized;

    const body = normalized.slice(0, -1);
    const dv = normalized.slice(-1);
    const formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${formattedBody}-${dv}`;
  }

  function formatFechaOrdenCorta(raw) {
    const clean = cleanVal(raw);
    if (!clean) return '';

    // 1. Formato DD/MM/AAAA, DD-MM-AAAA, DD.MM.AAAA o DD/MM/AA
    let m = clean.match(/^(\d{1,2})[\s/.-]+(\d{1,2})[\s/.-]+(\d{2,4})$/);
    if (m) {
      const dd = pad2(parseInt(m[1], 10));
      const mm = parseInt(m[2], 10);
      const yy = m[3].length === 2 ? `20${m[3]}` : m[3];
      if (mm >= 1 && mm <= 12) {
        return `${dd}.${MONTHS_SHORT_ES[mm - 1]}.${yy}`;
      }
    }

    // 2. Formato ISO AAAA-MM-DD o AAAA/MM/DD
    m = clean.match(/^(\d{4})[\s/.-]+(\d{1,2})[\s/.-]+(\d{1,2})$/);
    if (m) {
      const yy = m[1];
      const mm = parseInt(m[2], 10);
      const dd = pad2(parseInt(m[3], 10));
      if (mm >= 1 && mm <= 12) {
        return `${dd}.${MONTHS_SHORT_ES[mm - 1]}.${yy}`;
      }
    }

    // 3. 8 dígitos seguidos DDMMAAAA (ej: 12122026)
    m = clean.match(/^(\d{2})(\d{2})(\d{4})$/);
    if (m) {
      const dd = m[1];
      const mm = parseInt(m[2], 10);
      const yy = m[3];
      if (mm >= 1 && mm <= 12) {
        return `${dd}.${MONTHS_SHORT_ES[mm - 1]}.${yy}`;
      }
    }

    // 4. Formato con mes en texto (ej: 12 DIC 2026, 12-DICIEMBRE-2026, 12.DIC.2026)
    m = clean.match(/^(\d{1,2})[\s/.-]+([A-ZÁÉÍÓÚÑ]{3,12})[\s/.-]+(\d{2,4})$/);
    if (m) {
      const dd = pad2(parseInt(m[1], 10));
      const mesToken = m[2].slice(0, 3);
      const idx = MONTHS_SHORT_ES.indexOf(mesToken);
      const yy = m[3].length === 2 ? `20${m[3]}` : m[3];
      if (idx >= 0) {
        return `${dd}.${MONTHS_SHORT_ES[idx]}.${yy}`;
      }
    }

    return clean;
  }

  function buildHistoryTitle(data) {
    const tipo = getTipoIngreso(data);
    const nombre = cleanVal(data?.nombresApellidos) || 'SIN NOMBRE';
    const ci = formatRutValue(data?.cedulaIdentidad) || 'SIN CÉDULA';
    return `GUÍA DE ${tipo} - ${nombre} - ${ci}`;
  }

  // ==================== MAYÚSCULAS ESTRICTAS ====================
  function enforceUppercaseOnElement(el) {
    if (!el || el.tagName === 'SELECT') return;
    const isRut = el.id === 'cedulaIdentidad';
    const nextVal = isRut ? formatRutValue(el.value) : toUpper(el.value);
    if (el.value !== nextVal) {
      let start = null;
      let end = null;
      try {
        start = el.selectionStart;
        end = el.selectionEnd;
      } catch (_) {}
      el.value = nextVal;
      if (!isRut && start !== null && end !== null) {
        try {
          el.setSelectionRange(start, end);
        } catch (_) {}
      }
    }
  }

  function bindUppercaseAndSave() {
    FIELD_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      el.addEventListener('input', (e) => {
        if (!e.isComposing) {
          enforceUppercaseOnElement(el);
        }
        handleFieldSideEffects(id, el);
        updateWaInformePreview();
        scheduleSave();
      });

      el.addEventListener('compositionend', () => {
        enforceUppercaseOnElement(el);
        updateWaInformePreview();
        scheduleSave();
      });

      el.addEventListener('change', () => {
        enforceUppercaseOnElement(el);
        if (id === 'fechaOrden') el.value = formatFechaOrdenCorta(el.value);
        handleFieldSideEffects(id, el);
        updateWaInformePreview();
        saveFormToStorage();
      });

      el.addEventListener('blur', () => {
        enforceUppercaseOnElement(el);
        if (id === 'fechaOrden') el.value = formatFechaOrdenCorta(el.value);
        updateWaInformePreview();
        saveFormToStorage();
      });
    });

    // También forzar mayúsculas en el buscador del historial
    historySearch.addEventListener('input', (e) => {
      if (!e.isComposing) enforceUppercaseOnElement(historySearch);
      renderHistoryList();
    });
  }

  function handleFieldSideEffects(id, el) {
    if (id === 'tipoIngreso') {
      syncTipoIngresoUI();
    } else if (id === 'prontuarioPenal') {
      syncProntuarioUI(true);
    } else if (id === 'asetecTipo') {
      syncAsetecUI(true);
    } else {
      const pair = SELECT_OTRO_PAIRS.find(([selId]) => selId === id);
      if (pair) syncSelectOtroUI(pair[0], pair[1], true);
    }

    if (id === 'horaHH' && el.value.length === 2) {
      document.getElementById('horaMM')?.focus();
    } else if (id === 'nacDia' && el.value.length === 2) {
      document.getElementById('nacMes')?.focus();
    } else if (id === 'nacMes' && el.value.length === 2) {
      document.getElementById('nacAnio')?.focus();
    }

    if (id === 'nacDia' || id === 'nacMes' || id === 'nacAnio') {
      autoCalculateAge();
    }

    if (id === 'estadoCivil') {
      syncSexoInformeFromEstadoCivil(el.value);
    }
  }

  function syncSexoInformeFromEstadoCivil(estadoCivilVal) {
    const sexoEl = document.getElementById('sexoInforme');
    if (!sexoEl) return;
    const ec = cleanVal(estadoCivilVal);
    if (['SOLTERA', 'CASADA', 'DIVORCIADA', 'VIUDA', 'SEPARADA'].includes(ec)) {
      sexoEl.value = 'MUJER';
    } else if (['SOLTERO', 'CASADO', 'DIVORCIADO', 'VIUDO', 'SEPARADO'].includes(ec)) {
      sexoEl.value = 'HOMBRE';
    }
  }

  function autoCalculateAge() {
    const d = parseInt(document.getElementById('nacDia').value, 10);
    const m = parseInt(document.getElementById('nacMes').value, 10);
    const y = parseInt(document.getElementById('nacAnio').value, 10);

    if (!d || !m || !y || y < 1900 || y > new Date().getFullYear() || m < 1 || m > 12 || d < 1 || d > 31) {
      return;
    }

    const birth = new Date(y, m - 1, d);
    if (birth.getFullYear() !== y || birth.getMonth() !== m - 1 || birth.getDate() !== d) {
      return;
    }

    const today = new Date();
    let age = today.getFullYear() - y;
    const monthDiff = today.getMonth() - (m - 1);
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) {
      age--;
    }

    if (age >= 0 && age <= 125) {
      document.getElementById('edad').value = String(age);
    }
  }

  // ==================== FECHA Y HORA ACTUAL ====================
  function setCurrentDateTime(force = true) {
    const now = new Date();
    const diaEl = document.getElementById('fechaDia');
    const mesEl = document.getElementById('fechaMes');
    const anioEl = document.getElementById('fechaAnio');
    const hhEl = document.getElementById('horaHH');
    const mmEl = document.getElementById('horaMM');

    if (force || !diaEl.value) diaEl.value = pad2(now.getDate());
    if (force || !mesEl.value) mesEl.value = MONTHS_ES[now.getMonth()];
    if (force || !anioEl.value) anioEl.value = String(now.getFullYear());
    if (force || !hhEl.value) hhEl.value = pad2(now.getHours());
    if (force || !mmEl.value) mmEl.value = pad2(now.getMinutes());

    updateWaInformePreview();
    saveFormToStorage();
  }

  // ==================== ALMACENAMIENTO BORRADOR ACTUAL ====================
  function getFormData() {
    const data = {};
    FIELD_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (id === 'oficialGuardia') {
        data[id] = el ? String(el.value || '').trim() : '';
      } else {
        data[id] = el ? cleanVal(el.value) : '';
      }
    });
    data.tipoIngreso = getTipoIngreso(data);
    data.cedulaIdentidad = formatRutValue(data.cedulaIdentidad);
    data.fechaOrden = formatFechaOrdenCorta(data.fechaOrden);

    // Si se eligió OTRO en listas desplegables, usar el texto escrito al lado
    SELECT_OTRO_PAIRS.forEach(([selId, otroId]) => {
      if (data[selId] === 'OTRO' && data[otroId]) {
        data[selId] = data[otroId];
      }
    });
    return data;
  }

  function applyFormData(data) {
    const normalized = { ...(data || {}) };

    // Compatibilidad con guías antiguas que tenían texto libre en prontuarioPenal o asetec
    const oldPront = cleanVal(normalized.prontuarioPenal);
    if (oldPront && !CODIGO_OPTIONS.includes(oldPront)) {
      normalized.prontuarioPenal = 'OTRO';
      normalized.prontuarioDetalle = oldPront;
    }
    const oldAsetecTipo = cleanVal(normalized.asetecTipo);
    const oldAsetec = cleanVal(normalized.asetec);
    if (!oldAsetecTipo && oldAsetec) {
      normalized.asetecTipo = 'OTRO';
    }

    // Compatibilidad para listas desplegables con opción OTRO
    SELECT_OTRO_PAIRS.forEach(([selId, otroId]) => {
      const selEl = document.getElementById(selId);
      const val = cleanVal(normalized[selId]);
      if (!selEl || !val) return;
      const hasOpt = Array.from(selEl.options).some((opt) => cleanVal(opt.value) === val);
      if (!hasOpt) {
        normalized[selId] = 'OTRO';
        normalized[otroId] = val;
      }
    });

    FIELD_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        if (id === 'tipoIngreso') {
          el.value = getTipoIngreso(normalized);
        } else if (id === 'sexoInforme') {
          const sx = cleanVal(normalized.sexoInforme);
          if (sx === 'HOMBRE' || sx === 'MUJER') {
            el.value = sx;
          } else {
            const ec = cleanVal(normalized.estadoCivil);
            el.value = ['SOLTERA', 'CASADA', 'DIVORCIADA', 'VIUDA', 'SEPARADA'].includes(ec) ? 'MUJER' : 'HOMBRE';
          }
        } else if (id === 'fechaOrden') {
          el.value = formatFechaOrdenCorta(normalized[id]);
        } else if (id === 'oficialGuardia') {
          const val = String(normalized[id] || '').trim();
          renderOficialGuardiaSelect(val || getDefaultOficialGuardiaLabel());
        } else {
          el.value = typeof normalized[id] === 'string' ? toUpper(normalized[id]) : '';
        }
      }
    });
    syncTipoIngresoUI();
    syncProntuarioUI(false);
    syncAsetecUI(false);
    syncAllSelectOtroUI();
    updateWaInformePreview();
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveFormToStorage, 250);
  }

  // ==================== PUENTE CON ACTA VIRTUAL (acta-derechos-arrestado) ====================
  function buildActaPayload(d) {
    const tipo = getTipoIngreso(d); // "DETENIDO" o "ARRESTADO"
    const mesIdx = MONTHS_ES.indexOf(cleanVal(d?.fechaMes));
    const mesNum = mesIdx >= 0 ? pad2(mesIdx + 1) : '';
    const dia = d?.fechaDia ? pad2(d.fechaDia) : '';
    const anio = cleanVal(d?.fechaAnio);
    const fecha = (anio && mesNum && dia) ? `${anio}-${mesNum}-${dia}` : '';
    const hora = (d?.horaHH || d?.horaMM) ? `${pad2(d.horaHH || 0)}:${pad2(d.horaMM || 0)}` : '';
    const domicilioCompleto = [cleanVal(d?.domicilio), cleanVal(d?.comuna)].filter(Boolean).join(', ');

    // Solo antecedentes del detenido/arrestado (jamás toca Funcionario ni Testigo)
    return {
      calidad: tipo,
      fecha,
      dia,
      mes: cleanVal(d?.fechaMes),
      anio,
      hora,
      nombre: cleanVal(d?.nombresApellidos),
      nacionalidad: cleanVal(d?.nacionalidad),
      run: formatRutValue(d?.cedulaIdentidad),
      domicilio: domicilioCompleto,
      telefono: cleanVal(d?.fono)
    };
  }

  function publishToActaBridge(d) {
    if (!d || typeof d !== 'object') return;
    const payload = buildActaPayload(d);
    try {
      localStorage.setItem(ACTA_BRIDGE_STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        const bc = new BroadcastChannel(ACTA_BRIDGE_CHANNEL);
        bc.postMessage({ type: 'CARGAR_DATOS_DETENIDO', payload });
        bc.close();
      } catch (_) {}
    }
  }

  function syncHistoryToActaBridge(list) {
    try {
      const mapped = (Array.isArray(list) ? list : []).map((item) => ({
        id: item.id,
        savedAt: item.updatedAt || item.savedAt,
        ...buildActaPayload(item.data || {})
      }));
      localStorage.setItem(ACTA_BRIDGE_HISTORY_KEY, JSON.stringify(mapped));
    } catch (_) {}
  }

  // ==================== ACTA VIRTUAL INTEGRADA (SOLO HOJA OFICIAL) ====================
  const actaOverlay = document.getElementById('actaOverlay');
  const actaPageScaler = document.getElementById('actaPageScaler');
  const actaWordPage = document.getElementById('actaWordPage');
  const btnActaClose = document.getElementById('btnActaClose');
  const btnActaSendPdf = document.getElementById('btnActaSendPdf');
  const btnActaDownloadPdf = document.getElementById('btnActaDownloadPdf');
  const btnActaPrint = document.getElementById('btnActaPrint');

  const actaEl = {
    anexo: document.getElementById('actaAnexo'),
    tipoTitulo: document.getElementById('actaTipoTitulo'),
    tipoDatos: document.getElementById('actaTipoDatos'),
    motivoTipo: document.getElementById('actaMotivoTipo'),
    dia: document.getElementById('actaDia'),
    mes: document.getElementById('actaMes'),
    anio: document.getElementById('actaAnio'),
    hora: document.getElementById('actaHora'),
    min: document.getElementById('actaMin'),
    consularSi: document.getElementById('actaConsularSi'),
    consularNo: document.getElementById('actaConsularNo'),
    tapSi: document.getElementById('actaTapSi'),
    tapNo: document.getElementById('actaTapNo'),
    nombre: document.getElementById('actaNombre'),
    nacionalidad: document.getElementById('actaNacionalidad'),
    run: document.getElementById('actaRun'),
    domicilio: document.getElementById('actaDomicilio'),
    telefono: document.getElementById('actaTelefono'),
    funcGrado: document.getElementById('actaFuncGrado'),
    funcNombre: document.getElementById('actaFuncNombre'),
    testGrado: document.getElementById('actaTestGrado'),
    testNombre: document.getElementById('actaTestNombre'),
    sigArrestado: document.getElementById('actaSigArrestado'),
    sigFuncionario: document.getElementById('actaSigFuncionario'),
    sigTestigo: document.getElementById('actaSigTestigo')
  };

  const actaSigModal = document.getElementById('actaSigModal');
  const actaSigModalTitle = document.getElementById('actaSigModalTitle');
  const actaSigCanvas = document.getElementById('actaSigCanvas');
  const actaSigCtx = actaSigCanvas ? actaSigCanvas.getContext('2d') : null;
  const btnActaSigClear = document.getElementById('btnActaSigClear');
  const btnActaSigRemove = document.getElementById('btnActaSigRemove');
  const btnActaSigApply = document.getElementById('btnActaSigApply');

  const actaState = {
    consular: '', // '', 'si', 'no'
    calidad: 'DETENIDO',
    signatures: {
      arrestado: '',
      funcionario: '',
      testigo: '',
      salud_arrestado: '',
      salud_entrega: '',
      salud_recibe: '',
      entrega_entrega: '',
      entrega_recibe: '',
      vest_p1_func1: '',
      vest_p1_func2: '',
      vest_detenido: '',
      vest_p2_func1: '',
      vest_p2_func2: '',
      intim_detenido: '',
      intim_oficial: '',
      intim_func1: ''
    },
    activeSigTarget: null,
    hasStroke: false,
    isDrawing: false
  };

  const ACTA_RIGHTS_TEXT = [
    'Nadie puede ser privado de su libertad física, salvo por las causas y en las condiciones fijadas de antemano por las Constituciones Políticas de los Estados Partes o por las leyes dictadas conforme a ellas.',
    'Nadie puede ser sometido a detención o encarcelamiento arbitrarios.',
    'Toda persona detenida o retenida debe ser informada de las razones de su detención y notificada, sin demora, del cargo o cargos formulados contra ella.',
    'Toda persona detenida o retenida debe ser llevada, sin demora, ante un juez u otro funcionario autorizado por la ley para ejercer funciones judiciales y tendrá derecho a ser juzgada dentro de un plazo razonable o a ser puesta en libertad, sin perjuicio de que continúe el proceso. Su libertad podrá estar condicionada a garantías que aseguren su comparencia en el juicio.',
    'Toda persona privada de libertad tiene derecho a recurrir ante un juez o tribunal competente, a fin de que éste decida, sin demora, sobre la legalidad de su arresto o detención y ordene su libertad si el arresto o la detención fueran ilegales. En los Estados Partes cuyas leyes prevén que toda persona que se viera amenazada de ser privada de su libertad tiene derecho a recurrir a un juez o tribunal competente a fin de que éste decida sobre la legalidad de tal amenaza, dicho recurso no puede ser restringido ni abolido. Los recursos podrán interponerse por sí o por otra persona.',
    'Nadie será detenido por deudas. Este principio no limita los mandatos de autoridad judicial competente dictados por incumplimiento de deberes alimentarios u otras materias.',
    'Toda persona que haya sido ilegalmente detenida o presa, tendrá el derecho efectivo a obtener reparación.'
  ];

  function addMinutesToTime(hhRaw, mmRaw, addMin = 10) {
    let h = parseInt(hhRaw, 10);
    let m = parseInt(mmRaw, 10);
    if (isNaN(h) || isNaN(m)) {
      const now = new Date(Date.now() + addMin * 60000);
      return { hh: pad2(now.getHours()), mm: pad2(now.getMinutes()) };
    }
    const total = (h * 60 + m + addMin) % (24 * 60);
    return { hh: pad2(Math.floor(total / 60)), mm: pad2(total % 60) };
  }

  function renderActaConsular() {
    if (!actaEl.consularSi || !actaEl.consularNo) return;
    actaEl.consularSi.textContent = actaState.consular === 'si' ? 'X' : '';
    actaEl.consularNo.textContent = actaState.consular === 'no' ? 'X' : '';
    actaEl.consularSi.classList.toggle('filled', actaState.consular === 'si');
    actaEl.consularNo.classList.toggle('filled', actaState.consular === 'no');
  }

  function renderActaSignatures() {
    [
      ['arrestado', actaEl.sigArrestado, '.acta-sig-box'],
      ['funcionario', actaEl.sigFuncionario, '.acta-sig-box'],
      ['testigo', actaEl.sigTestigo, '.acta-sig-box'],
      ['salud_arrestado', document.getElementById('saludSigArrestado'), '.salud-sig-block'],
      ['salud_entrega', document.getElementById('saludSigEntrega'), '.salud-sig-block'],
      ['salud_recibe', document.getElementById('saludSigRecibe'), '.salud-sig-block'],
      ['entrega_entrega', document.getElementById('entregaSigEntrega'), '.salud-sig-block'],
      ['entrega_recibe', document.getElementById('entregaSigRecibe'), '.salud-sig-block'],
      ['vest_p1_func1', document.getElementById('vestSigP1F1'), '.vest-sig-box'],
      ['vest_p1_func2', document.getElementById('vestSigP1F2'), '.vest-sig-box'],
      ['vest_detenido', document.getElementById('vestSigDetenido'), '.vest-sig-box'],
      ['vest_p2_func1', document.getElementById('vestSigP2F1'), '.vest-sig-box'],
      ['vest_p2_func2', document.getElementById('vestSigP2F2'), '.vest-sig-box'],
      ['intim_detenido', document.getElementById('intimSigDetenido'), '.vest-sig-box'],
      ['intim_oficial', document.getElementById('intimSigOficial'), '.vest-sig-box'],
      ['intim_func1', document.getElementById('intimSigFunc1'), '.vest-sig-box']
    ].forEach(([key, imgEl, containerSel]) => {
      if (!imgEl) return;
      const box = imgEl.closest(containerSel);
      const dataUrl = actaState.signatures[key];
      if (dataUrl) {
        imgEl.src = dataUrl;
        imgEl.hidden = false;
        if (box) box.classList.add('has-sig');
      } else {
        imgEl.removeAttribute('src');
        imgEl.hidden = true;
        if (box) box.classList.remove('has-sig');
      }
    });
  }

  function fitActaPageToScreen() {
    if (!actaOverlay || actaOverlay.classList.contains('hidden') || !actaWordPage || !actaPageScaler) return;
    const area = actaOverlay.querySelector('.acta-scroll-area');
    if (!area) return;
    actaPageScaler.style.transform = '';
    actaPageScaler.style.height = '';
    const pageW = actaWordPage.offsetWidth || 816;
    const pageH = actaWordPage.offsetHeight || 1247;
    const availW = Math.max(280, area.clientWidth - 20);
    const scale = Math.min(1, availW / pageW);
    if (scale < 0.995) {
      actaPageScaler.style.transform = `scale(${scale.toFixed(4)})`;
      actaPageScaler.style.height = `${Math.ceil(pageH * scale)}px`;
    }
  }

  function populateActaFromGuia(d) {
    const tipo = getTipoIngreso(d);
    actaState.calidad = tipo;
    syncAnexosByTipo(tipo);
    if (actaEl.tipoTitulo) actaEl.tipoTitulo.textContent = tipo;
    if (actaEl.tipoDatos) actaEl.tipoDatos.textContent = tipo;
    if (actaEl.motivoTipo) {
      actaEl.motivoTipo.textContent = tipo === 'ARRESTADO' ? 'arresto' : 'detención';
    }

    const now = new Date();
    const dia = d.fechaDia ? pad2(d.fechaDia) : pad2(now.getDate());
    const mesRaw = cleanVal(d.fechaMes) || MONTHS_ES[now.getMonth()];
    const mesCap = mesRaw.charAt(0).toLocaleUpperCase('es-CL') + mesRaw.slice(1).toLocaleLowerCase('es-CL');
    const anio = cleanVal(d.fechaAnio) || String(now.getFullYear());
    const plus10 = addMinutesToTime(d.horaHH, d.horaMM, 10);

    if (actaEl.dia) actaEl.dia.textContent = dia;
    if (actaEl.mes) actaEl.mes.textContent = mesCap;
    if (actaEl.anio) actaEl.anio.textContent = anio;
    if (actaEl.hora) actaEl.hora.textContent = plus10.hh;
    if (actaEl.min) actaEl.min.textContent = plus10.mm;

    const domicilioCompleto = [cleanVal(d.domicilio), cleanVal(d.comuna)].filter(Boolean).join(', ');
    if (actaEl.nombre) actaEl.nombre.textContent = cleanVal(d.nombresApellidos);
    if (actaEl.nacionalidad) actaEl.nacionalidad.textContent = cleanVal(d.nacionalidad);
    if (actaEl.run) actaEl.run.textContent = formatRutValue(d.cedulaIdentidad);
    if (actaEl.domicilio) actaEl.domicilio.textContent = domicilioCompleto;
    if (actaEl.telefono) actaEl.telefono.textContent = cleanVal(d.fono);

    // Jamás tocar Funcionario ni Testigo (se llenan directo en la hoja)
    renderActaConsular();
    renderActaSignatures();
  }

  function openActaDerechos(customData = null, { skipAutoHistory = false } = {}) {
    const data = customData || getFormData();
    if (!skipAutoHistory && hasMeaningfulData(data)) {
      saveCurrentToHistory({ silent: true });
    }
    publishToActaBridge(data);
    populateActaFromGuia(data);

    closeModal(historyModal);
    closeModal(shareModal);
    closeModal(previewModal);

    actaOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(fitActaPageToScreen);
  }

  function closeActaDerechos() {
    actaOverlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function trimCanvasWhitespace(sourceCanvas) {
    const w = sourceCanvas.width;
    const h = sourceCanvas.height;
    const pixels = sourceCanvas.getContext('2d').getImageData(0, 0, w, h).data;
    let minX = w, minY = h, maxX = 0, maxY = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (pixels[(y * w + x) * 4 + 3] > 10) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX <= minX || maxY <= minY) return sourceCanvas.toDataURL('image/png');
    const pad = 8;
    const sx = Math.max(0, minX - pad);
    const sy = Math.max(0, minY - pad);
    const sw = Math.min(w - sx, maxX - minX + pad * 2);
    const sh = Math.min(h - sy, maxY - minY + pad * 2);
    const out = document.createElement('canvas');
    out.width = sw;
    out.height = sh;
    out.getContext('2d').drawImage(sourceCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
    return out.toDataURL('image/png');
  }

  function initActaInteractions() {
    if (!actaOverlay) return;

    // Botones barra superior
    btnActaClose?.addEventListener('click', closeActaDerechos);
    btnActaPrint?.addEventListener('click', printActaOficio);
    btnActaDownloadPdf?.addEventListener('click', downloadActaPdf);
    btnActaSendPdf?.addEventListener('click', shareActaPdf);

    // Consular Sí / No tocable directo en la hoja
    function toggleConsular(val) {
      actaState.consular = actaState.consular === val ? '' : val;
      renderActaConsular();
    }
    actaEl.tapSi?.addEventListener('click', () => toggleConsular('si'));
    actaEl.tapNo?.addEventListener('click', () => toggleConsular('no'));

    // Campos editables inline en mayúsculas (Anexo, Funcionario, Testigo)
    [actaEl.anexo, actaEl.funcGrado, actaEl.funcNombre, actaEl.testGrado, actaEl.testNombre].forEach((el) => {
      if (!el) return;
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          el.blur();
        }
      });
      el.addEventListener('blur', () => {
        el.textContent = cleanVal(el.textContent);
      });
    });

    // Hora y minutos editables inline
    [actaEl.hora, actaEl.min].forEach((el) => {
      if (!el) return;
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          el.blur();
        }
      });
      el.addEventListener('blur', () => {
        const digits = (el.textContent || '').replace(/\D/g, '').slice(0, 2);
        if (!digits) {
          el.textContent = '';
          return;
        }
        const max = el === actaEl.hora ? 23 : 59;
        el.textContent = pad2(Math.min(max, parseInt(digits, 10) || 0));
      });
    });

    // Modal de firma para las 3 firmas del Acta
    if (actaSigCanvas && actaSigCtx) {
      actaSigCtx.lineCap = 'round';
      actaSigCtx.lineJoin = 'round';
      actaSigCtx.strokeStyle = '#000000';
      actaSigCtx.lineWidth = 3.2;

      function getPos(e) {
        const rect = actaSigCanvas.getBoundingClientRect();
        return {
          x: (e.clientX - rect.left) * (actaSigCanvas.width / rect.width),
          y: (e.clientY - rect.top) * (actaSigCanvas.height / rect.height)
        };
      }

      actaSigCanvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        actaSigCanvas.setPointerCapture(e.pointerId);
        actaState.isDrawing = true;
        actaState.hasStroke = true;
        const pos = getPos(e);
        actaSigCtx.beginPath();
        actaSigCtx.moveTo(pos.x, pos.y);
        actaSigCtx.lineTo(pos.x + 0.1, pos.y + 0.1);
        actaSigCtx.stroke();
      });

      actaSigCanvas.addEventListener('pointermove', (e) => {
        if (!actaState.isDrawing) return;
        e.preventDefault();
        const pos = getPos(e);
        actaSigCtx.lineTo(pos.x, pos.y);
        actaSigCtx.stroke();
      });

      function endActaStroke() {
        if (!actaState.isDrawing) return;
        actaState.isDrawing = false;
        actaSigCtx.closePath();
      }
      actaSigCanvas.addEventListener('pointerup', endActaStroke);
      actaSigCanvas.addEventListener('pointercancel', endActaStroke);

      document.querySelectorAll('[data-acta-sign]').forEach((box) => {
        box.addEventListener('click', () => {
          const target = box.getAttribute('data-acta-sign');
          actaState.activeSigTarget = target;
          actaState.hasStroke = false;
          actaSigCtx.clearRect(0, 0, actaSigCanvas.width, actaSigCanvas.height);

          const personaLabel = actaState.calidad === 'DETENIDO' ? 'Detenido' : 'Arrestado';
          const titles = {
            arrestado: `Firma del ${personaLabel}`,
            funcionario: 'Firma del Funcionario',
            testigo: 'Firma del Testigo',
            salud_arrestado: `Firma del ${personaLabel}`,
            salud_entrega: 'Firma ENTREGA',
            salud_recibe: 'Firma RECIBE',
            entrega_entrega: 'Firma ENTREGA',
            entrega_recibe: 'Firma RECIBE',
            vest_p1_func1: 'Firma — Funcionario Registro (Lugar)',
            vest_p1_func2: 'Firma — Funcionario Presencia (Lugar)',
            vest_detenido: `Firma del ${personaLabel}`,
            vest_p2_func1: 'Firma — Funcionario Registro (Unidad)',
            vest_p2_func2: 'Firma — Funcionario Presencia (Unidad)',
            intim_detenido: 'Firma del Detenido',
            intim_oficial: 'Firma — Oficial a Cargo de la Intimación',
            intim_func1: 'Firma — Funcionario Participante'
          };
          actaSigModalTitle.textContent = titles[target] || 'Firma Digital';
          btnActaSigRemove.classList.toggle('hidden', !actaState.signatures[target]);
          openModal(actaSigModal);
        });
      });

      btnActaSigClear?.addEventListener('click', () => {
        actaSigCtx.clearRect(0, 0, actaSigCanvas.width, actaSigCanvas.height);
        actaState.hasStroke = false;
      });

      btnActaSigRemove?.addEventListener('click', () => {
        if (!actaState.activeSigTarget) return;
        actaState.signatures[actaState.activeSigTarget] = '';
        renderActaSignatures();
        closeModal(actaSigModal);
        showToast('Firma eliminada');
      });

      btnActaSigApply?.addEventListener('click', () => {
        if (!actaState.activeSigTarget) return;
        if (!actaState.hasStroke) {
          showToast('Dibuja una firma antes de aplicar');
          return;
        }
        actaState.signatures[actaState.activeSigTarget] = trimCanvasWhitespace(actaSigCanvas);
        renderActaSignatures();
        closeModal(actaSigModal);
        showToast('Firma aplicada al Acta');
      });
    }

    window.addEventListener('resize', fitActaPageToScreen);
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('printing-acta');
      fitActaPageToScreen();
    });
  }

  function getActaSnapshot() {
    return {
      calidad: actaState.calidad,
      anexo: cleanVal(actaEl.anexo?.textContent),
      dia: (actaEl.dia?.textContent || '').trim(),
      mes: (actaEl.mes?.textContent || '').trim(),
      anio: (actaEl.anio?.textContent || '').trim() || String(new Date().getFullYear()),
      hora: (actaEl.hora?.textContent || '').trim(),
      min: (actaEl.min?.textContent || '').trim(),
      consular: actaState.consular,
      nombre: cleanVal(actaEl.nombre?.textContent),
      nacionalidad: cleanVal(actaEl.nacionalidad?.textContent),
      run: cleanVal(actaEl.run?.textContent),
      domicilio: cleanVal(actaEl.domicilio?.textContent),
      telefono: cleanVal(actaEl.telefono?.textContent),
      funcGrado: cleanVal(actaEl.funcGrado?.textContent),
      funcNombre: cleanVal(actaEl.funcNombre?.textContent),
      testGrado: cleanVal(actaEl.testGrado?.textContent),
      testNombre: cleanVal(actaEl.testNombre?.textContent),
      signatures: { ...actaState.signatures }
    };
  }

  function buildActaPdfFilename(snap) {
    const tipo = snap.calidad === 'DETENIDO' ? 'DETENIDO' : 'ARRESTADO';
    const nombre = (snap.nombre || 'SIN_NOMBRE')
      .replace(/[^A-Z0-9Ñ]+/g, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 36);
    const anexoPart = snap.anexo ? `_ANEXO_${snap.anexo.replace(/[^A-Z0-9Ñ]+/g, '_')}` : '';
    return `ACTA_DERECHOS_${tipo}_${nombre}${anexoPart}.pdf`;
  }

  function printActaOficio() {
    document.body.classList.add('printing-acta');
    setTimeout(() => window.print(), 80);
  }

  async function buildActaVectorPdfBlob(snap) {
    // Hoja Oficio Chileno: 216 x 330 mm (612 x 936 pt), margen izquierdo amplio 36mm (102 pt), derecho 15mm (42.5 pt)
    const pageW = 612;
    const pageH = 936;
    const marginL = 102;
    const marginR = 42.5;
    const contentW = pageW - marginL - marginR; // 467.5 pt
    const fs = 9.6;
    const lineH = 12.6;

    const mCanvas = document.createElement('canvas');
    const mCtx = mCanvas.getContext('2d');
    function measurePt(text, size, bold = false) {
      mCtx.font = `${bold ? 'bold ' : ''}${size}px Arial, Helvetica, sans-serif`;
      return mCtx.measureText(text || '').width;
    }

    function wrapPt(text, maxW, size, bold = false) {
      const clean = sanitizeWinAnsi(text);
      if (!clean) return [''];
      const words = clean.split(/\s+/).filter(Boolean);
      const out = [];
      let cur = words[0] || '';
      for (let i = 1; i < words.length; i++) {
        const cand = `${cur} ${words[i]}`;
        if (measurePt(cand, size, bold) <= maxW) cur = cand;
        else {
          out.push(cur);
          cur = words[i];
        }
      }
      if (cur) out.push(cur);
      return out;
    }

    const ops = [];
    let y = 48;

    // 1. Encabezado izquierdo + Anexo Nº derecho
    const instTxt = 'POLICÍA DE INVESTIGACIONES DE CHILE';
    const unitTxt = sanitizeWinAnsi(getUnitTitle());
    const instW = measurePt(instTxt, 9.8, true);
    const unitW = measurePt(unitTxt, 9.1, false);
    ops.push({ type: 'text', x: marginL, y, size: 9.8, bold: true, text: instTxt });
    ops.push({ type: 'text', x: marginL + (instW - unitW) / 2, y: y + 12.5, size: 9.1, bold: false, text: unitTxt });

    const anexoRightEnd = pageW - marginR;
    const anexoLineW = 54;
    const anexoLbl = 'Anexo Nº ';
    const anexoLblW = measurePt(anexoLbl, 9.8, false);
    const slashW = measurePt('/', 9.8, false);
    const anexoStartX = anexoRightEnd - slashW - anexoLineW - anexoLblW;
    const anexoY = y + 12.5;
    ops.push({ type: 'text', x: anexoStartX, y: anexoY, size: 9.8, bold: false, text: anexoLbl });
    const aLineX1 = anexoStartX + anexoLblW;
    const aLineX2 = aLineX1 + anexoLineW;
    ops.push({ type: 'line', x1: aLineX1, y1: anexoY + 2, x2: aLineX2, y2: anexoY + 2, lw: 0.75 });
    if (snap.anexo) {
      const aw = measurePt(snap.anexo, 9.8, true);
      ops.push({ type: 'text', x: aLineX1 + Math.max(2, (anexoLineW - aw) / 2), y: anexoY, size: 9.8, bold: true, text: snap.anexo });
    }
    ops.push({ type: 'text', x: aLineX2 + 1, y: anexoY, size: 9.8, bold: false, text: '/' });

    y += 34;

    // 2. Título centrado y subrayado
    const title = `ACTA DE INFORMACIÓN DERECHOS DEL ${snap.calidad}`;
    const titleW = measurePt(title, 11, true);
    const titleX = marginL + (contentW - titleW) / 2;
    ops.push({ type: 'text', x: titleX, y, size: 11, bold: true, text: title });
    ops.push({ type: 'line', x1: titleX, y1: y + 2.2, x2: titleX + titleW, y2: y + 2.2, lw: 1 });
    y += 20;

    // 3. Párrafo introductorio
    const motivoPalabra = snap.calidad === 'ARRESTADO' ? 'arresto' : 'detención';
    const intro =
      `En San Javier a ${snap.dia || '___'} días del mes de ${snap.mes || '__________'} del año ${snap.anio || '2026'}, ` +
      `siendo las ${snap.hora || '__'}:${snap.min || '__'} horas, el funcionario que suscribe, declara que se ha dado a ` +
      `conocer a la persona individualizada más adelante, el motivo de su ${motivoPalabra} y los derechos contemplados en el ` +
      `artículo 7° del Decreto N° 873 de 05.ENE.991, que aprueba Convención Americana sobre Derechos Humanos, denominada ` +
      `"Pacto de San José de Costa Rica" y artículo 9° del Decreto N° 778 de 29.ABR.989, que promulga el Pacto ` +
      `Internacional de Derechos Civiles y Políticos, esto es:`;
    wrapPt(intro, contentW, fs, false).forEach((ln) => {
      ops.push({ type: 'text', x: marginL, y, size: fs, bold: false, text: ln });
      y += lineH;
    });
    y += 6;

    // 4. Derechos 1 a 7 con sangría francesa
    const numColW = 16;
    ACTA_RIGHTS_TEXT.forEach((art, idx) => {
      ops.push({ type: 'text', x: marginL, y, size: fs, bold: false, text: `${idx + 1}.` });
      wrapPt(art, contentW - numColW, fs, false).forEach((ln) => {
        ops.push({ type: 'text', x: marginL + numColW, y, size: fs, bold: false, text: ln });
        y += lineH - 0.3;
      });
      y += 4;
    });

    // 5. Recuadro Sólo Arrestados Extranjeros
    y += 3;
    const boxTop = y;
    const boxPadX = 12;
    const foreignTxt =
      'SÓLO ARRESTADOS EXTRANJEROS: El derecho que le asiste en orden a decidir que su situación sea comunicada al ' +
      'representante Consular de su país y sobre su voluntad de entrevistarse con el mismo. (Artículo 36 Nº1 y 2 de la Convención de Viena).';
    const foreignLines = wrapPt(foreignTxt, contentW - boxPadX * 2, fs, false);
    let fy = boxTop + 15;
    foreignLines.forEach((ln) => {
      ops.push({ type: 'text', x: marginL + boxPadX, y: fy, size: fs, bold: false, text: ln });
      fy += lineH;
    });

    const optY = fy + 8;
    const siX = marginL + contentW * 0.34;
    const noX = marginL + contentW * 0.60;
    ops.push({ type: 'text', x: siX, y: optY, size: fs, bold: false, text: 'Sí' });
    ops.push({ type: 'oval', cx: siX + 26, cy: optY - 3, rx: 8.5, ry: 5.8, filled: snap.consular === 'si' });
    ops.push({ type: 'text', x: noX, y: optY, size: fs, bold: false, text: 'No' });
    ops.push({ type: 'oval', cx: noX + 28, cy: optY - 3, rx: 8.5, ry: 5.8, filled: snap.consular === 'no' });

    const boxBottom = optY + 11;
    ops.push({ type: 'rect', x: marginL, yTop: boxTop, w: contentW, h: boxBottom - boxTop, lw: 0.9 });
    y = boxBottom + 18;

    // Preparar las 3 firmas JPEG (si existen)
    const sigImages = {};
    const sigKeys = ['arrestado', 'funcionario', 'testigo'];
    let nextImgId = 7;
    for (const k of sigKeys) {
      if (snap.signatures[k]) {
        const jpeg = await buildSignatureJpegBytes(snap.signatures[k]);
        if (jpeg) {
          sigImages[k] = { ...jpeg, objId: nextImgId++, name: `/Im${k}` };
        }
      }
    }

    function drawUnderlineField(label, value, widthFactor = 1) {
      ops.push({ type: 'text', x: marginL, y, size: fs, bold: false, text: label });
      const lw = measurePt(label, fs, false) + 5;
      const lineStart = marginL + lw;
      const maxLineEnd = marginL + contentW;
      const lineEnd = widthFactor < 1 ? Math.min(maxLineEnd, lineStart + contentW * widthFactor) : maxLineEnd;
      ops.push({ type: 'line', x1: lineStart, y1: y + 2.2, x2: lineEnd, y2: y + 2.2, lw: 0.75 });
      if (value) {
        ops.push({ type: 'text', x: lineStart + 3, y, size: fs, bold: true, text: value });
      }
      y += 16.5;
    }

    function drawSignatureBlock(sigKey) {
      y += 22;
      const sigLineW = 130;
      const sigLbl = 'Firma';
      const sigLblW = measurePt(sigLbl, fs, false) + 5;
      const lineEnd = pageW - marginR;
      const lineStart = lineEnd - sigLineW;
      ops.push({ type: 'text', x: lineStart - sigLblW, y, size: fs, bold: false, text: sigLbl });
      ops.push({ type: 'line', x1: lineStart, y1: y + 2, x2: lineEnd, y2: y + 2, lw: 0.75 });

      const sigData = sigImages[sigKey];
      if (sigData) {
        const maxW = 118;
        const maxH = 34;
        const ratio = Math.min(maxW / sigData.width, maxH / sigData.height);
        const drawW = Number((sigData.width * ratio).toFixed(2));
        const drawH = Number((sigData.height * ratio).toFixed(2));
        const drawX = Number((lineStart + (sigLineW - drawW) / 2).toFixed(2));
        const drawPdfY = Number((pageH - (y + 1)).toFixed(2));
        ops.push({ type: 'image', name: sigData.name, x: drawX, yPdf: drawPdfY, w: drawW, h: drawH });
      }
      y += 16;
    }

    // 6. DATOS DEL DETENIDO / ARRESTADO
    ops.push({ type: 'text', x: marginL, y, size: 9.8, bold: true, text: `DATOS DEL ${snap.calidad}` });
    y += 15;
    drawUnderlineField('Nombre y Apellidos:', snap.nombre, 1);
    drawUnderlineField('Nacionalidad:', snap.nacionalidad, 0.56);
    drawUnderlineField('Run/Pasaporte:', snap.run, 0.56);
    drawUnderlineField('Domicilio:', snap.domicilio, 1);
    drawUnderlineField('Teléfono:', snap.telefono, 0.42);
    drawSignatureBlock('arrestado');

    // 7. FUNCIONARIO QUE REALIZÓ LA DILIGENCIA
    ops.push({ type: 'text', x: marginL, y, size: 9.8, bold: true, text: 'FUNCIONARIO QUE REALIZÓ LA DILIGENCIA:' });
    y += 15;
    drawUnderlineField('Grado:', snap.funcGrado, 0.54);
    drawUnderlineField('Nombre y apellidos:', snap.funcNombre, 1);
    drawSignatureBlock('funcionario');

    // 8. TESTIGO (S) DE LA DILIGENCIA
    ops.push({ type: 'text', x: marginL, y, size: 9.8, bold: true, text: 'TESTIGO (S) DE LA DILIGENCIA' });
    y += 15;
    drawUnderlineField('Grado:', snap.testGrado, 0.54);
    drawUnderlineField('Nombre y apellidos:', snap.testNombre, 1);
    drawSignatureBlock('testigo');

    // Construir stream de contenido PDF
    const asciiEnc = new TextEncoder();
    const streamChunks = [];
    function pushStreamStr(s) { streamChunks.push(asciiEnc.encode(s)); }
    pushStreamStr('0 0 0 rg 0 0 0 RG\n');

    ops.forEach((op) => {
      if (op.type === 'image') {
        pushStreamStr(`q\n${op.w} 0 0 ${op.h} ${op.x} ${op.yPdf} cm\n${op.name} Do\nQ\n`);
      } else if (op.type === 'line') {
        const py1 = (pageH - op.y1).toFixed(2);
        const py2 = (pageH - op.y2).toFixed(2);
        pushStreamStr(`${op.lw} w ${op.x1.toFixed(2)} ${py1} m ${op.x2.toFixed(2)} ${py2} l S\n`);
      } else if (op.type === 'rect') {
        const pyBottom = (pageH - (op.yTop + op.h)).toFixed(2);
        pushStreamStr(`${op.lw} w ${op.x.toFixed(2)} ${pyBottom} ${op.w.toFixed(2)} ${op.h.toFixed(2)} re S\n`);
      } else if (op.type === 'oval') {
        const cx = op.cx;
        const cy = pageH - op.cy;
        const rx = op.rx;
        const ry = op.ry;
        const k = 0.5522847498;
        const ox = rx * k;
        const oy = ry * k;
        pushStreamStr(
          `0.9 w ${(cx + rx).toFixed(2)} ${cy.toFixed(2)} m ` +
          `${(cx + rx).toFixed(2)} ${(cy + oy).toFixed(2)} ${(cx + ox).toFixed(2)} ${(cy + ry).toFixed(2)} ${cx.toFixed(2)} ${(cy + ry).toFixed(2)} c ` +
          `${(cx - ox).toFixed(2)} ${(cy + ry).toFixed(2)} ${(cx - rx).toFixed(2)} ${(cy + oy).toFixed(2)} ${(cx - rx).toFixed(2)} ${cy.toFixed(2)} c ` +
          `${(cx - rx).toFixed(2)} ${(cy - oy).toFixed(2)} ${(cx - ox).toFixed(2)} ${(cy - ry).toFixed(2)} ${cx.toFixed(2)} ${(cy - ry).toFixed(2)} c ` +
          `${(cx + ox).toFixed(2)} ${(cy - ry).toFixed(2)} ${(cx + rx).toFixed(2)} ${(cy - oy).toFixed(2)} ${(cx + rx).toFixed(2)} ${cy.toFixed(2)} c ` +
          `S\n`
        );
        if (op.filled) {
          const xw = measurePt('X', 9, true);
          pushStreamStr(`BT /F2 9 Tf 1 0 0 1 ${(cx - xw / 2).toFixed(2)} ${(cy - 3.2).toFixed(2)} Tm (X) Tj ET\n`);
        }
      } else if (op.type === 'text') {
        const py = (pageH - op.y).toFixed(2);
        const fontRef = op.bold ? '/F2' : '/F1';
        pushStreamStr(`BT ${fontRef} ${op.size} Tf 1 0 0 1 ${op.x.toFixed(2)} ${py} Tm `);
        streamChunks.push(encodeWinAnsiPdfLiteral(op.text));
        pushStreamStr(' Tj ET\n');
      }
    });

    let streamLen = 0;
    streamChunks.forEach((c) => { streamLen += c.length; });
    const contentBytes = new Uint8Array(streamLen);
    let pos = 0;
    streamChunks.forEach((c) => { contentBytes.set(c, pos); pos += c.length; });

    // Ensamblar PDF 1.4
    const pdfChunks = [];
    let byteOffset = 0;
    function pushBytes(u8) { pdfChunks.push(u8); byteOffset += u8.length; }
    function pushStr(s) { pushBytes(asciiEnc.encode(s)); }

    const imgEntries = Object.values(sigImages);
    const totalObjs = 6 + imgEntries.length;
    const offsets = [0];

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    offsets[1] = byteOffset;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    offsets[2] = byteOffset;
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    const xobjStr = imgEntries.length
      ? ` /XObject << ${imgEntries.map((im) => `${im.name} ${im.objId} 0 R`).join(' ')} >>`
      : '';
    offsets[3] = byteOffset;
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
      `/Resources << /Font << /F1 4 0 R /F2 5 0 R >>${xobjStr} >> /Contents 6 0 R >>\nendobj\n`
    );

    offsets[4] = byteOffset;
    pushStr('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[5] = byteOffset;
    pushStr('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[6] = byteOffset;
    pushStr(`6 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('endstream\nendobj\n');

    imgEntries.forEach((im) => {
      offsets[im.objId] = byteOffset;
      pushStr(
        `${im.objId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.width} /Height ${im.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`
      );
      pushBytes(im.bytes);
      pushStr('\nendstream\nendobj\n');
    });

    const xrefOffset = byteOffset;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

    return new Blob(pdfChunks, { type: 'application/pdf' });
  }

  async function downloadActaPdf() {
    try {
      showToast('Generando PDF del Acta...');
      const snap = getActaSnapshot();
      const blob = await buildActaVectorPdfBlob(snap);
      downloadBlob(blob, buildActaPdfFilename(snap));
      showToast('PDF del Acta descargado');
    } catch (_) {
      showToast('Error al generar el PDF del Acta');
    }
  }

  async function shareActaPdf() {
    try {
      showToast('Generando PDF del Acta...');
      const snap = getActaSnapshot();
      const blob = await buildActaVectorPdfBlob(snap);
      const filename = buildActaPdfFilename(snap);
      const file = new File([blob], filename, { type: 'application/pdf' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `ACTA DE DERECHOS DEL ${snap.calidad} - BICRIM SAN JAVIER`,
          text: `ACTA DE INFORMACIÓN DERECHOS DEL ${snap.calidad}: ${snap.nombre || 'DOCUMENTO OFICIAL'}`,
          files: [file]
        });
        showToast('PDF del Acta enviado');
      } else {
        downloadBlob(blob, filename);
        showToast('PDF del Acta descargado. Adjúntalo para enviar.', 3600);
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showToast('Error al compartir el PDF del Acta');
    }
  }

  // ==================== SELECTOR DE ACTAS Y ACTA ESTADO DE SALUD (SOLO HOJA OFICIAL) ====================
  const actasMenuModal = document.getElementById('actasMenuModal');
  const btnOpenActaDerechos = document.getElementById('btnOpenActaDerechos');
  const btnOpenActaSalud = document.getElementById('btnOpenActaSalud');

  const saludOverlay = document.getElementById('saludOverlay');
  const saludPageScaler = document.getElementById('saludPageScaler');
  const saludWordPage = document.getElementById('saludWordPage');
  const btnSaludClose = document.getElementById('btnSaludClose');
  const btnSaludSendPdf = document.getElementById('btnSaludSendPdf');
  const btnSaludDownloadPdf = document.getElementById('btnSaludDownloadPdf');
  const btnSaludPrint = document.getElementById('btnSaludPrint');

  const saludEl = {
    anexo: document.getElementById('saludAnexo'),
    tipoAntecedentes: document.getElementById('saludTipoAntecedentes'),
    tipoDecl1: document.getElementById('saludTipoDecl1'),
    tipoDecl2: document.getElementById('saludTipoDecl2'),
    tipoFirma: document.getElementById('saludTipoFirma'),
    nombres: document.getElementById('saludNombres'),
    apellidos: document.getElementById('saludApellidos'),
    tipoDoc: document.getElementById('saludTipoDoc'),
    numDoc: document.getElementById('saludNumDoc'),
    sexo: document.getElementById('saludSexo'),
    edad: document.getElementById('saludEdad'),
    fechaNac: document.getElementById('saludFechaNac'),
    nacionalidad: document.getElementById('saludNacionalidad'),
    yoNombre: document.getElementById('saludYoNombre'),
    yoRut: document.getElementById('saludYoRut'),
    cualEnfermedad: document.getElementById('saludCualEnfermedad'),
    queMedicamentos: document.getElementById('saludQueMedicamentos'),
    emergencia: document.getElementById('saludEmergencia'),
    cualLesion: document.getElementById('saludCualLesion'),
    comuna: document.getElementById('saludComuna'),
    fechaDD: document.getElementById('saludFechaDD'),
    fechaMM: document.getElementById('saludFechaMM'),
    fechaAA: document.getElementById('saludFechaAA'),
    entregaNombre: document.getElementById('saludEntregaNombre'),
    recibeNombre: document.getElementById('saludRecibeNombre')
  };

  let pendingActaSource = { data: null, skipAutoHistory: false, recordId: null, entregaEspecies: null };

  const saludState = {
    calidad: 'ARRESTADO',
    checks: {
      leeEscribe: '',
      enfermo: '',
      tratamiento: '',
      medicamentos: '',
      tieneConsigo: '',
      lesiones: ''
    }
  };

  function openActasMenu(customData = null, { skipAutoHistory = false, recordId = null, entregaEspecies = null } = {}) {
    pendingActaSource = { data: customData, skipAutoHistory, recordId, entregaEspecies };
    const tipo = getTipoIngreso(customData || getFormData());
    const btnIntim = document.getElementById('btnOpenActaIntimacion');
    if (btnIntim) {
      btnIntim.classList.toggle('hidden', tipo !== 'DETENIDO');
    }
    syncAnexosByTipo(tipo);
    closeModal(historyModal);
    openModal(actasMenuModal);
  }

  function splitNombresApellidos(fullName) {
    const clean = cleanVal(fullName);
    if (!clean) return { nombres: '', apellidos: '' };
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 1) return { nombres: parts[0], apellidos: '' };
    if (parts.length === 2) return { nombres: parts[0], apellidos: parts[1] };
    return {
      nombres: parts.slice(0, -2).join(' '),
      apellidos: parts.slice(-2).join(' ')
    };
  }

  function renderSaludChecks() {
    Object.keys(saludState.checks).forEach((q) => {
      const val = saludState.checks[q];
      const boxSi = document.getElementById(`saludBox_${q}_SI`);
      const boxNo = document.getElementById(`saludBox_${q}_NO`);
      if (boxSi) boxSi.textContent = val === 'SI' ? 'X' : '';
      if (boxNo) boxNo.textContent = val === 'NO' ? 'X' : '';
    });
    if (saludEl.cualLesion) {
      const showLesion = saludState.checks.lesiones === 'SI';
      saludEl.cualLesion.classList.toggle('hidden', !showLesion);
      if (!showLesion) {
        saludEl.cualLesion.textContent = '';
      }
    }
  }

  function syncSaludYoLine() {
    const full = [cleanVal(saludEl.nombres?.textContent), cleanVal(saludEl.apellidos?.textContent)]
      .filter(Boolean)
      .join(' ');
    if (saludEl.yoNombre) saludEl.yoNombre.textContent = full;
    if (saludEl.yoRut) saludEl.yoRut.textContent = cleanVal(saludEl.numDoc?.textContent);
  }

  function fitSaludPageToScreen() {
    if (!saludOverlay || saludOverlay.classList.contains('hidden') || !saludWordPage || !saludPageScaler) return;
    const area = saludOverlay.querySelector('.acta-scroll-area');
    if (!area) return;
    saludPageScaler.style.transform = '';
    saludPageScaler.style.height = '';
    const pageW = saludWordPage.offsetWidth || 816;
    const pageH = saludWordPage.offsetHeight || 1247;
    const availW = Math.max(280, area.clientWidth - 20);
    const scale = Math.min(1, availW / pageW);
    if (scale < 0.995) {
      saludPageScaler.style.transform = `scale(${scale.toFixed(4)})`;
      saludPageScaler.style.height = `${Math.ceil(pageH * scale)}px`;
    }
  }

  function populateSaludFromGuia(d) {
    const tipo = getTipoIngreso(d);
    saludState.calidad = tipo;
    actaState.calidad = tipo;
    syncAnexosByTipo(tipo);
    if (saludEl.tipoAntecedentes) saludEl.tipoAntecedentes.textContent = tipo;
    if (saludEl.tipoDecl1) saludEl.tipoDecl1.textContent = tipo;
    if (saludEl.tipoDecl2) saludEl.tipoDecl2.textContent = tipo;
    if (saludEl.tipoFirma) saludEl.tipoFirma.textContent = tipo;

    const { nombres, apellidos } = splitNombresApellidos(d.nombresApellidos);
    if (saludEl.nombres) saludEl.nombres.textContent = nombres;
    if (saludEl.apellidos) saludEl.apellidos.textContent = apellidos;

    const ci = formatRutValue(d.cedulaIdentidad);
    if (saludEl.tipoDoc) {
      if (ci.includes('PASAPORTE')) saludEl.tipoDoc.value = 'PASAPORTE';
      else if (ci.includes('SIN ') || ci.includes('INDOCUMENTADO')) saludEl.tipoDoc.value = 'SIN DOCUMENTO';
      else saludEl.tipoDoc.value = 'CÉDULA DE IDENTIDAD';
    }
    if (saludEl.numDoc) saludEl.numDoc.textContent = ci;

    if (saludEl.edad) saludEl.edad.textContent = cleanVal(d.edad);
    const fNac = [d.nacDia, d.nacMes, d.nacAnio].filter(Boolean).join('/');
    if (saludEl.fechaNac) saludEl.fechaNac.textContent = fNac;
    if (saludEl.nacionalidad) saludEl.nacionalidad.textContent = cleanVal(d.nacionalidad);

    // Pre-marcar LEE Y ESCRIBE según escolaridad solo si aún no se eligió manualmente, y sincronizar con Acta de Entrega
    if (!saludState.checks.leeEscribe) {
      const esc = cleanVal(d.escolaridad);
      if (esc === 'SIN ESCOLARIDAD') saludState.checks.leeEscribe = 'NO';
      else if (esc) saludState.checks.leeEscribe = 'SI';
    }
    if (saludState.checks.leeEscribe === 'SI' || saludState.checks.leeEscribe === 'NO') {
      entregaState.leeEscribe = saludState.checks.leeEscribe;
      renderEntregaChecks();
    }

    // Emergencia avisar a -> auto-llenado desde "Avisa a" de la Guía
    if (saludEl.emergencia && !cleanVal(saludEl.emergencia.textContent)) {
      saludEl.emergencia.textContent = cleanVal(d.avisaA);
    } else if (saludEl.emergencia && cleanVal(d.avisaA)) {
      saludEl.emergencia.textContent = cleanVal(d.avisaA);
    }

    // Fecha DD/MM/AA desde la Guía
    const now = new Date();
    const dd = d.fechaDia ? pad2(d.fechaDia) : pad2(now.getDate());
    const mesIdx = MONTHS_ES.indexOf(cleanVal(d.fechaMes));
    const mm = mesIdx >= 0 ? pad2(mesIdx + 1) : pad2(now.getMonth() + 1);
    const anioFull = cleanVal(d.fechaAnio) || String(now.getFullYear());
    const aa = anioFull.slice(-2);
    if (saludEl.fechaDD) saludEl.fechaDD.textContent = dd;
    if (saludEl.fechaMM) saludEl.fechaMM.textContent = mm;
    if (saludEl.fechaAA) saludEl.fechaAA.textContent = aa;
    if (saludEl.comuna && !saludEl.comuna.textContent.trim()) {
      saludEl.comuna.textContent = 'San Javier';
    }

    syncSaludYoLine();
    renderSaludChecks();
    renderActaSignatures();
  }

  function openActaSalud(customData = null, { skipAutoHistory = false } = {}) {
    const data = customData || getFormData();
    if (!skipAutoHistory && hasMeaningfulData(data)) {
      saveCurrentToHistory({ silent: true });
    }
    populateSaludFromGuia(data);

    closeModal(actasMenuModal);
    closeModal(historyModal);
    closeModal(shareModal);
    closeModal(previewModal);

    saludOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(fitSaludPageToScreen);
  }

  function closeActaSalud() {
    saludOverlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function initSaludInteractions() {
    if (!saludOverlay) return;

    btnOpenActaDerechos?.addEventListener('click', () => {
      closeModal(actasMenuModal);
      openActaDerechos(pendingActaSource.data, { skipAutoHistory: pendingActaSource.skipAutoHistory });
    });

    btnOpenActaSalud?.addEventListener('click', () => {
      closeModal(actasMenuModal);
      openActaSalud(pendingActaSource.data, { skipAutoHistory: pendingActaSource.skipAutoHistory });
    });

    btnSaludClose?.addEventListener('click', closeActaSalud);
    btnSaludPrint?.addEventListener('click', printSaludOficio);
    btnSaludDownloadPdf?.addEventListener('click', downloadSaludPdf);
    btnSaludSendPdf?.addEventListener('click', shareSaludPdf);

    // Casillas SI / NO tocables con X
    document.querySelectorAll('[data-salud-q]').forEach((opt) => {
      opt.addEventListener('click', () => {
        const q = opt.getAttribute('data-salud-q');
        const val = opt.getAttribute('data-salud-val');
        saludState.checks[q] = saludState.checks[q] === val ? '' : val;
        renderSaludChecks();
        if (q === 'lesiones' && saludState.checks.lesiones === 'SI') {
          saludEl.cualLesion?.focus();
        }
        if (q === 'leeEscribe') {
          entregaState.leeEscribe = saludState.checks.leeEscribe;
          renderEntregaChecks();
        }
      });
    });

    // Sincronizar SEXO seleccionado en Acta de Salud automáticamente hacia Acta de Entrega
    saludEl.sexo?.addEventListener('change', () => {
      if (entregaEl.sexo) {
        entregaEl.sexo.value = saludEl.sexo.value;
      }
    });

    // Sincronizar edición inline de nombres/apellidos/RUT con la línea YO,...
    [saludEl.nombres, saludEl.apellidos, saludEl.numDoc].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', syncSaludYoLine);
      el.addEventListener('blur', () => {
        el.textContent = el === saludEl.numDoc ? formatRutValue(el.textContent) : cleanVal(el.textContent);
        syncSaludYoLine();
      });
    });

    // Mayúsculas automáticas en campos editables inline de Salud
    [
      saludEl.anexo, saludEl.edad, saludEl.fechaNac, saludEl.nacionalidad,
      saludEl.cualEnfermedad, saludEl.queMedicamentos, saludEl.emergencia,
      saludEl.cualLesion, saludEl.entregaNombre, saludEl.recibeNombre
    ].forEach((el) => {
      if (!el) return;
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          el.blur();
        }
      });
      el.addEventListener('blur', () => {
        el.textContent = cleanVal(el.textContent);
      });
    });

    window.addEventListener('resize', fitSaludPageToScreen);
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('printing-salud');
      fitSaludPageToScreen();
    });
  }

  function getSaludSnapshot() {
    return {
      calidad: saludState.calidad,
      anexo: cleanVal(saludEl.anexo?.textContent),
      nombres: cleanVal(saludEl.nombres?.textContent),
      apellidos: cleanVal(saludEl.apellidos?.textContent),
      tipoDoc: cleanVal(saludEl.tipoDoc?.value || 'CÉDULA DE IDENTIDAD'),
      numDoc: cleanVal(saludEl.numDoc?.textContent),
      sexo: cleanVal(saludEl.sexo?.value || ''),
      edad: cleanVal(saludEl.edad?.textContent),
      fechaNac: cleanVal(saludEl.fechaNac?.textContent),
      nacionalidad: cleanVal(saludEl.nacionalidad?.textContent),
      yoNombre: cleanVal(saludEl.yoNombre?.textContent),
      yoRut: cleanVal(saludEl.yoRut?.textContent),
      checks: { ...saludState.checks },
      cualEnfermedad: cleanVal(saludEl.cualEnfermedad?.textContent),
      queMedicamentos: cleanVal(saludEl.queMedicamentos?.textContent),
      emergencia: cleanVal(saludEl.emergencia?.textContent),
      cualLesion: saludState.checks.lesiones === 'SI' ? cleanVal(saludEl.cualLesion?.textContent) : '',
      comuna: (saludEl.comuna?.textContent || 'San Javier').trim(),
      fechaDD: (saludEl.fechaDD?.textContent || '').trim(),
      fechaMM: (saludEl.fechaMM?.textContent || '').trim(),
      fechaAA: (saludEl.fechaAA?.textContent || '').trim(),
      entregaNombre: cleanVal(saludEl.entregaNombre?.textContent),
      recibeNombre: cleanVal(saludEl.recibeNombre?.textContent),
      signatures: {
        arrestado: actaState.signatures.salud_arrestado,
        entrega: actaState.signatures.salud_entrega,
        recibe: actaState.signatures.salud_recibe
      }
    };
  }

  function buildSaludPdfFilename(snap) {
    const nombre = (snap.yoNombre || 'SIN_NOMBRE')
      .replace(/[^A-Z0-9Ñ]+/g, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 36);
    const anexoPart = snap.anexo ? `_ANEXO_${snap.anexo.replace(/[^A-Z0-9Ñ]+/g, '_')}` : '';
    return `ACTA_ESTADO_SALUD_${nombre}${anexoPart}.pdf`;
  }

  function printSaludOficio() {
    document.body.classList.add('printing-salud');
    setTimeout(() => window.print(), 80);
  }

  async function buildSaludVectorPdfBlob(snap) {
    // Hoja Oficio Chileno: 216 x 330 mm (612 x 936 pt), margen izquierdo 36mm (102 pt), derecho 15mm (42.5 pt)
    const pageW = 612;
    const pageH = 936;
    const marginL = 102;
    const marginR = 42.5;
    const contentW = pageW - marginL - marginR; // 467.5 pt
    const fs = 9.2;

    const mCanvas = document.createElement('canvas');
    const mCtx = mCanvas.getContext('2d');
    function measurePt(text, size, bold = false) {
      mCtx.font = `${bold ? 'bold ' : ''}${size}px Arial, Helvetica, sans-serif`;
      return mCtx.measureText(text || '').width;
    }

    const ops = [];
    let y = 46;

    // 1. Encabezado izquierdo + ANEXO Nº derecho
    const instTxt = 'POLICÍA DE INVESTIGACIONES DE CHILE';
    const unitTxt = sanitizeWinAnsi(getUnitTitle());
    const instW = measurePt(instTxt, 9.8, true);
    const unitW = measurePt(unitTxt, 9, false);
    ops.push({ type: 'text', x: marginL, y, size: 9.8, bold: true, text: instTxt });
    ops.push({ type: 'text', x: marginL + (instW - unitW) / 2, y: y + 12.5, size: 9, bold: false, text: unitTxt });

    const anexoRightEnd = pageW - marginR;
    const anexoLineW = 58;
    const anexoLbl = 'ANEXO Nº ';
    const anexoLblW = measurePt(anexoLbl, 9.5, true);
    const slashW = measurePt('/', 9.5, true);
    const anexoStartX = anexoRightEnd - slashW - anexoLineW - anexoLblW;
    ops.push({ type: 'text', x: anexoStartX, y, size: 9.5, bold: true, text: anexoLbl });
    const aLineX1 = anexoStartX + anexoLblW;
    const aLineX2 = aLineX1 + anexoLineW;
    ops.push({ type: 'line', x1: aLineX1, y1: y + 2, x2: aLineX2, y2: y + 2, lw: 0.8 });
    if (snap.anexo) {
      const aw = measurePt(snap.anexo, 9.5, true);
      ops.push({ type: 'text', x: aLineX1 + Math.max(2, (anexoLineW - aw) / 2), y, size: 9.5, bold: true, text: snap.anexo });
    }
    ops.push({ type: 'text', x: aLineX2 + 1, y, size: 9.5, bold: true, text: '/' });

    y += 38;

    // 2. Título principal centrado y subrayado
    const title = 'ACTA DE ESTADO DE SALUD';
    const titleW = measurePt(title, 13, true);
    const titleX = marginL + (contentW - titleW) / 2;
    ops.push({ type: 'text', x: titleX, y, size: 13, bold: true, text: title });
    ops.push({ type: 'line', x1: titleX, y1: y + 2.5, x2: titleX + titleW, y2: y + 2.5, lw: 1.1 });
    y += 22;

    // 3. Subtítulo + Tabla Antecedentes (8 filas)
    ops.push({ type: 'text', x: marginL, y, size: 9.2, bold: true, text: `ANTECEDENTES DEL ${snap.calidad}` });
    y += 8;

    const tableRows = [
      { label: 'NOMBRES', val: snap.nombres, boldVal: false },
      { label: 'APELLIDOS', val: snap.apellidos, boldVal: false },
      { label: 'TIPO DOC. IDENTIFICACIÓN', val: snap.tipoDoc, boldVal: true },
      { label: 'N° DOC. IDENTIFICACIÓN', val: snap.numDoc, boldVal: false },
      { label: 'SEXO', val: snap.sexo, boldVal: false },
      { label: 'EDAD', val: snap.edad, boldVal: false },
      { label: 'FECHA DE NACIMIENTO', val: snap.fechaNac, boldVal: false },
      { label: 'NACIONALIDAD', val: snap.nacionalidad, boldVal: false }
    ];

    const col1W = contentW * 0.34;
    const col2W = contentW - col1W;
    const rowH = 19.5;
    tableRows.forEach((r) => {
      ops.push({ type: 'rect', x: marginL, yTop: y, w: col1W, h: rowH, lw: 0.85 });
      ops.push({ type: 'rect', x: marginL + col1W, yTop: y, w: col2W, h: rowH, lw: 0.85 });
      ops.push({ type: 'text', x: marginL + 5, y: y + 13, size: 8.8, bold: true, text: r.label });
      if (r.val) {
        ops.push({ type: 'text', x: marginL + col1W + 6, y: y + 13, size: 8.8, bold: r.boldVal, text: r.val });
      }
      y += rowH;
    });

    y += 18;

    // Helper para dibujar casilla SI [X] / NO [ ]
    function drawCheckBox(x, baselineY, checked) {
      const bw = 24;
      const bh = 14.5;
      ops.push({ type: 'rect', x, yTop: baselineY - 11.5, w: bw, h: bh, lw: 0.9 });
      if (checked) {
        const xw = measurePt('X', 10.5, true);
        ops.push({ type: 'text', x: x + (bw - xw) / 2, y: baselineY - 0.5, size: 10.5, bold: true, text: 'X' });
      }
    }

    // 4. LEE Y ESCRIBE
    ops.push({ type: 'text', x: marginL + 4, y, size: 9.2, bold: true, text: 'LEE Y ESCRIBE' });
    const leeSiX = marginL + 168;
    const leeNoX = marginL + 286;
    ops.push({ type: 'text', x: leeSiX, y, size: 9, bold: false, text: 'SI' });
    drawCheckBox(leeSiX + 16, y, snap.checks.leeEscribe === 'SI');
    ops.push({ type: 'text', x: leeNoX, y, size: 9, bold: false, text: 'NO' });
    drawCheckBox(leeNoX + 20, y, snap.checks.leeEscribe === 'NO');
    y += 26;

    // 5. Título Declaración
    const declTitle = `DECLARACIÓN DE ESTADO DE SALUD DEL ${snap.calidad}`;
    const dtW = measurePt(declTitle, 10.4, true);
    const dtX = marginL + (contentW - dtW) / 2;
    ops.push({ type: 'text', x: dtX, y, size: 10.4, bold: true, text: declTitle });
    ops.push({ type: 'line', x1: dtX, y1: y + 2, x2: dtX + dtW, y2: y + 2, lw: 0.95 });
    y += 24;

    // 6. YO, ... RUN: ... DECLARO:
    const yoLbl = 'YO,';
    const rutLbl = ', RUN:';
    const yoW = measurePt(yoLbl, 9.2, true);
    const rutLblW = measurePt(rutLbl, 9.2, true);
    const rutLineW = 108;
    const commaW = measurePt(',', 9.2, true);
    const nameLineX1 = marginL + yoW + 5;
    const rutLineX2 = pageW - marginR - commaW - 3;
    const rutLineX1 = rutLineX2 - rutLineW;
    const rutLblX = rutLineX1 - rutLblW - 5;
    const nameLineX2 = rutLblX - 4;

    ops.push({ type: 'text', x: marginL, y, size: 9.2, bold: true, text: yoLbl });
    ops.push({ type: 'line', x1: nameLineX1, y1: y + 2.2, x2: nameLineX2, y2: y + 2.2, lw: 0.85 });
    if (snap.yoNombre) {
      ops.push({ type: 'text', x: nameLineX1 + 3, y, size: 9.2, bold: true, text: snap.yoNombre });
    }
    ops.push({ type: 'text', x: rutLblX, y, size: 9.2, bold: true, text: rutLbl });
    ops.push({ type: 'line', x1: rutLineX1, y1: y + 2.2, x2: rutLineX2, y2: y + 2.2, lw: 0.85 });
    if (snap.yoRut) {
      ops.push({ type: 'text', x: rutLineX1 + 3, y, size: 9.2, bold: true, text: snap.yoRut });
    }
    ops.push({ type: 'text', x: rutLineX2 + 2, y, size: 9.2, bold: true, text: ',' });
    y += 15;
    ops.push({ type: 'text', x: marginL, y, size: 9.2, bold: true, text: 'DECLARO:' });
    y += 22;

    // 7. Preguntas a) a h)
    const rightColX = marginL + contentW - 190;
    const rightColW = 190;
    const qStep = 24;

    const questions = [
      { letter: 'a)', text: '¿ESTÁ ENFERMO?', type: 'sino', key: 'enfermo' },
      { letter: 'b)', text: '¿CUÁL ES SU ENFERMEDAD?', type: 'box', val: snap.cualEnfermedad },
      { letter: 'c)', text: '¿ESTÁ EN TRATAMIENTO MÉDICO?', type: 'sino', key: 'tratamiento' },
      { letter: 'd)', text: '¿TOMA MEDICAMENTOS?', type: 'sino', key: 'medicamentos' },
      { letter: 'e)', text: '¿QUÉ MEDICAMENTOS TOMA?', type: 'box', val: snap.queMedicamentos },
      { letter: 'f)', text: '¿LOS TIENE CONSIGO?', type: 'sino', key: 'tieneConsigo' },
      { letter: 'g)', text: 'EN CASO DE EMERGENCIA AVISAR A:', type: 'box', val: snap.emergencia },
      { letter: 'h)', text: '¿TIENE LESIONES CORPORALES?', type: 'sino', key: 'lesiones' }
    ];

    questions.forEach((q) => {
      ops.push({ type: 'text', x: marginL + 2, y, size: fs, bold: false, text: q.letter });
      ops.push({ type: 'text', x: marginL + 24, y, size: fs, bold: false, text: q.text });
      if (q.type === 'sino') {
        const siX = rightColX + 10;
        const noX = pageW - marginR - 46;
        ops.push({ type: 'text', x: siX, y, size: 9, bold: false, text: 'SI' });
        drawCheckBox(siX + 16, y, snap.checks[q.key] === 'SI');
        ops.push({ type: 'text', x: noX, y, size: 9, bold: false, text: 'NO' });
        drawCheckBox(noX + 20, y, snap.checks[q.key] === 'NO');
      } else {
        ops.push({ type: 'rect', x: rightColX, yTop: y - 12, w: rightColW, h: 16.5, lw: 0.9 });
        if (q.val) {
          ops.push({ type: 'text', x: rightColX + 4, y: y - 0.5, size: 8.6, bold: true, text: q.val });
        }
      }
      y += qStep;
    });

    // 8. Línea divisoria horizontal (con detalle de lesión sobre la misma línea si marcó SI) + Comuna / Fecha DD/MM/AA
    y += 4;
    if (snap.checks.lesiones === 'SI' && snap.cualLesion) {
      ops.push({ type: 'text', x: marginL + 2, y: y - 3.5, size: 9, bold: true, text: snap.cualLesion });
    }
    ops.push({ type: 'line', x1: marginL, y1: y, x2: pageW - marginR, y2: y, lw: 1 });
    y += 22;

    const cfStartX = marginL + 74;
    ops.push({ type: 'text', x: cfStartX, y, size: 9, bold: false, text: 'COMUNA' });
    const comBoxX = cfStartX + 46;
    const comBoxW = 84;
    ops.push({ type: 'rect', x: comBoxX, yTop: y - 11.5, w: comBoxW, h: 15.5, lw: 0.7, dashed: true });
    if (snap.comuna) {
      const cw = measurePt(snap.comuna, 9, false);
      ops.push({ type: 'text', x: comBoxX + Math.max(3, (comBoxW - cw) / 2), y: y - 0.5, size: 9, bold: false, text: snap.comuna });
    }

    const fecLblX = comBoxX + comBoxW + 22;
    ops.push({ type: 'text', x: fecLblX, y, size: 9, bold: false, text: 'FECHA DD/MM/AA' });
    const dBoxX = fecLblX + 84;
    [snap.fechaDD, snap.fechaMM, snap.fechaAA].forEach((num, idx) => {
      const bx = dBoxX + idx * 27;
      ops.push({ type: 'rect', x: bx, yTop: y - 11.5, w: 23, h: 15.5, lw: 0.7, dashed: true });
      if (num) {
        const nw = measurePt(num, 9, false);
        ops.push({ type: 'text', x: bx + Math.max(2, (23 - nw) / 2), y: y - 0.5, size: 9, bold: false, text: num });
      }
    });

    // Preparar las 3 firmas JPEG
    const sigImages = {};
    let nextImgId = 7;
    for (const k of ['arrestado', 'entrega', 'recibe']) {
      if (snap.signatures[k]) {
        const jpeg = await buildSignatureJpegBytes(snap.signatures[k]);
        if (jpeg) sigImages[k] = { ...jpeg, objId: nextImgId++, name: `/ImS${k}` };
      }
    }

    function placeSigImage(key, lineX1, lineW, lineY) {
      const im = sigImages[key];
      if (!im) return;
      const maxW = lineW - 14;
      const maxH = 44;
      const ratio = Math.min(maxW / im.width, maxH / im.height);
      const drawW = Number((im.width * ratio).toFixed(2));
      const drawH = Number((im.height * ratio).toFixed(2));
      const drawX = Number((lineX1 + (lineW - drawW) / 2).toFixed(2));
      const drawPdfY = Number((pageH - (lineY - 1)).toFixed(2));
      ops.push({ type: 'image', name: im.name, x: drawX, yPdf: drawPdfY, w: drawW, h: drawH });
    }

    // 9. Firma centrada ARRESTADO/DETENIDO
    const sigCenterY = Math.max(y + 102, 770);
    const sigLineW = 165;
    const sigCenterX = marginL + (contentW - sigLineW) / 2;
    placeSigImage('arrestado', sigCenterX, sigLineW, sigCenterY);
    ops.push({ type: 'line', x1: sigCenterX, y1: sigCenterY, x2: sigCenterX + sigLineW, y2: sigCenterY, lw: 0.9 });
    const capArr = `(FIRMA ${snap.calidad})`;
    const capArrW = measurePt(capArr, 8.6, false);
    ops.push({ type: 'text', x: sigCenterX + (sigLineW - capArrW) / 2, y: sigCenterY + 12, size: 8.6, bold: false, text: capArr });

    // 10. Firmas inferiores ENTREGA y RECIBE
    const sigBotY = Math.max(sigCenterY + 84, 856);
    const entX = marginL + 10;
    const recX = pageW - marginR - sigLineW - 10;

    [
      { key: 'entrega', x: entX, optName: snap.entregaNombre, role: 'ENTREGA' },
      { key: 'recibe', x: recX, optName: snap.recibeNombre, role: 'RECIBE' }
    ].forEach((col) => {
      placeSigImage(col.key, col.x, sigLineW, sigBotY);
      ops.push({ type: 'line', x1: col.x, y1: sigBotY, x2: col.x + sigLineW, y2: sigBotY, lw: 0.9 });
      let cy = sigBotY + 12;
      if (col.optName) {
        const onw = measurePt(col.optName, 8.4, true);
        ops.push({ type: 'text', x: col.x + (sigLineW - onw) / 2, y: cy, size: 8.4, bold: true, text: col.optName });
        cy += 11;
      }
      const rw = measurePt(col.role, 8.8, false);
      ops.push({ type: 'text', x: col.x + (sigLineW - rw) / 2, y: cy, size: 8.8, bold: false, text: col.role });
      const sub = '(Nombre, Grado y Firma)';
      const sw = measurePt(sub, 8.2, false);
      ops.push({ type: 'text', x: col.x + (sigLineW - sw) / 2, y: cy + 10.5, size: 8.2, bold: false, text: sub });
    });

    // Construir stream PDF
    const asciiEnc = new TextEncoder();
    const streamChunks = [];
    function pushStreamStr(s) { streamChunks.push(asciiEnc.encode(s)); }
    pushStreamStr('0 0 0 rg 0 0 0 RG\n');

    ops.forEach((op) => {
      if (op.type === 'image') {
        pushStreamStr(`q\n${op.w} 0 0 ${op.h} ${op.x} ${op.yPdf} cm\n${op.name} Do\nQ\n`);
      } else if (op.type === 'line') {
        const py1 = (pageH - op.y1).toFixed(2);
        const py2 = (pageH - op.y2).toFixed(2);
        pushStreamStr(`${op.lw} w ${op.x1.toFixed(2)} ${py1} m ${op.x2.toFixed(2)} ${py2} l S\n`);
      } else if (op.type === 'rect') {
        const pyBottom = (pageH - (op.yTop + op.h)).toFixed(2);
        if (op.dashed) pushStreamStr('[1.5 1.5] 0 d ');
        pushStreamStr(`${op.lw} w ${op.x.toFixed(2)} ${pyBottom} ${op.w.toFixed(2)} ${op.h.toFixed(2)} re S\n`);
        if (op.dashed) pushStreamStr('[] 0 d\n');
      } else if (op.type === 'text') {
        const py = (pageH - op.y).toFixed(2);
        const fontRef = op.bold ? '/F2' : '/F1';
        pushStreamStr(`BT ${fontRef} ${op.size} Tf 1 0 0 1 ${op.x.toFixed(2)} ${py} Tm `);
        streamChunks.push(encodeWinAnsiPdfLiteral(op.text));
        pushStreamStr(' Tj ET\n');
      }
    });

    let streamLen = 0;
    streamChunks.forEach((c) => { streamLen += c.length; });
    const contentBytes = new Uint8Array(streamLen);
    let pos = 0;
    streamChunks.forEach((c) => { contentBytes.set(c, pos); pos += c.length; });

    const pdfChunks = [];
    let byteOffset = 0;
    function pushBytes(u8) { pdfChunks.push(u8); byteOffset += u8.length; }
    function pushStr(s) { pushBytes(asciiEnc.encode(s)); }

    const imgEntries = Object.values(sigImages);
    const totalObjs = 6 + imgEntries.length;
    const offsets = [0];

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    offsets[1] = byteOffset;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    offsets[2] = byteOffset;
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    const xobjStr = imgEntries.length
      ? ` /XObject << ${imgEntries.map((im) => `${im.name} ${im.objId} 0 R`).join(' ')} >>`
      : '';
    offsets[3] = byteOffset;
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
      `/Resources << /Font << /F1 4 0 R /F2 5 0 R >>${xobjStr} >> /Contents 6 0 R >>\nendobj\n`
    );

    offsets[4] = byteOffset;
    pushStr('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[5] = byteOffset;
    pushStr('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[6] = byteOffset;
    pushStr(`6 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('endstream\nendobj\n');

    imgEntries.forEach((im) => {
      offsets[im.objId] = byteOffset;
      pushStr(
        `${im.objId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.width} /Height ${im.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`
      );
      pushBytes(im.bytes);
      pushStr('\nendstream\nendobj\n');
    });

    const xrefOffset = byteOffset;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

    return new Blob(pdfChunks, { type: 'application/pdf' });
  }

  async function downloadSaludPdf() {
    try {
      showToast('Generando PDF Acta de Salud...');
      const snap = getSaludSnapshot();
      const blob = await buildSaludVectorPdfBlob(snap);
      downloadBlob(blob, buildSaludPdfFilename(snap));
      showToast('PDF Acta de Estado de Salud descargado');
    } catch (_) {
      showToast('Error al generar el PDF de Salud');
    }
  }

  async function shareSaludPdf() {
    try {
      showToast('Generando PDF Acta de Salud...');
      const snap = getSaludSnapshot();
      const blob = await buildSaludVectorPdfBlob(snap);
      const filename = buildSaludPdfFilename(snap);
      const file = new File([blob], filename, { type: 'application/pdf' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `ACTA DE ESTADO DE SALUD - BICRIM SAN JAVIER`,
          text: `ACTA DE ESTADO DE SALUD: ${snap.yoNombre || 'DOCUMENTO OFICIAL'}`,
          files: [file]
        });
        showToast('PDF Acta de Salud enviado');
      } else {
        downloadBlob(blob, filename);
        showToast('PDF descargado. Adjúntalo para enviar.', 3600);
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showToast('Error al compartir el PDF de Salud');
    }
  }

  // ==================== ACTA VIRTUAL DE ENTREGA (SOLO HOJA OFICIAL) ====================
  const btnOpenActaEntrega = document.getElementById('btnOpenActaEntrega');
  const entregaOverlay = document.getElementById('entregaOverlay');
  const entregaPageScaler = document.getElementById('entregaPageScaler');
  const entregaWordPage = document.getElementById('entregaWordPage');
  const btnEntregaClose = document.getElementById('btnEntregaClose');
  const btnEntregaSendPdf = document.getElementById('btnEntregaSendPdf');
  const btnEntregaDownloadPdf = document.getElementById('btnEntregaDownloadPdf');
  const btnEntregaPrint = document.getElementById('btnEntregaPrint');

  const entregaPhotoBox = document.getElementById('entregaPhotoBox');
  const entregaPhotoInput = document.getElementById('entregaPhotoInput');
  const entregaPhotoImg = document.getElementById('entregaPhotoImg');
  const entregaPhotoControls = document.getElementById('entregaPhotoControls');
  const btnEntregaSelectPhoto = document.getElementById('btnEntregaSelectPhoto');
  const btnEntregaAdjustPhoto = document.getElementById('btnEntregaAdjustPhoto');
  const btnEntregaRemovePhoto = document.getElementById('btnEntregaRemovePhoto');

  const photoCropModal = document.getElementById('photoCropModal');
  const photoCropStage = document.getElementById('photoCropStage');
  const photoCropCanvas = document.getElementById('photoCropCanvas');
  const photoCropCtx = photoCropCanvas ? photoCropCanvas.getContext('2d') : null;
  const photoZoomRange = document.getElementById('photoZoomRange');
  const btnPhotoZoomOut = document.getElementById('btnPhotoZoomOut');
  const btnPhotoZoomIn = document.getElementById('btnPhotoZoomIn');
  const btnPhotoFitCover = document.getElementById('btnPhotoFitCover');
  const btnPhotoFitContain = document.getElementById('btnPhotoFitContain');
  const btnPhotoChangeFile = document.getElementById('btnPhotoChangeFile');
  const btnCancelPhotoCrop = document.getElementById('btnCancelPhotoCrop');
  const btnApplyPhotoCrop = document.getElementById('btnApplyPhotoCrop');

  const entregaEl = {
    tipoTitulo: document.getElementById('entregaTipoTitulo'),
    tipoAntecedentes: document.getElementById('entregaTipoAntecedentes'),
    nombres: document.getElementById('entregaNombres'),
    apellidos: document.getElementById('entregaApellidos'),
    tipoDoc: document.getElementById('entregaTipoDoc'),
    numDoc: document.getElementById('entregaNumDoc'),
    sexo: document.getElementById('entregaSexo'),
    edad: document.getElementById('entregaEdad'),
    fechaNac: document.getElementById('entregaFechaNac'),
    nacionalidad: document.getElementById('entregaNacionalidad'),
    nParte: document.getElementById('entregaNParte'),
    tribunal: document.getElementById('entregaTribunal'),
    causa: document.getElementById('entregaCausa'),
    rit: document.getElementById('entregaRit'),
    delito: document.getElementById('entregaDelito'),
    unidad: document.getElementById('entregaUnidad'),
    fecha: document.getElementById('entregaFecha'),
    hora: document.getElementById('entregaHora'),
    entregaNombre: document.getElementById('entregaEntregaNombre'),
    recibeNombre: document.getElementById('entregaRecibeNombre')
  };

  const entregaState = {
    calidad: 'ARRESTADO',
    verificacion: 'toma', // 'lector' | 'toma' | 'no_verificada' | ''
    leeEscribe: '',       // 'SI' | 'NO' | ''
    photoDataUrl: '',
    photoSourceImg: null,
    photoCrop: { mode: 'cover', zoom: 1, offsetX: 0, offsetY: 0 },
    recordId: null,
    isHistoryPreview: false,
    draftEspecies: []
  };

  function normalizeEspeciesList(raw) {
    const out = [];
    for (let i = 0; i < 8; i++) {
      const row = Array.isArray(raw) && raw[i] && typeof raw[i] === 'object' ? raw[i] : {};
      out.push({
        num: cleanVal(row.num),
        desc: cleanVal(row.desc)
      });
    }
    return out;
  }

  function getEntregaEspecies() {
    const especies = [];
    for (let i = 1; i <= 8; i++) {
      especies.push({
        num: cleanVal(document.getElementById(`entEspNum${i}`)?.textContent),
        desc: cleanVal(document.getElementById(`entEspDesc${i}`)?.textContent)
      });
    }
    return especies;
  }

  function applyEntregaEspecies(list, { updateDraft = false } = {}) {
    const norm = normalizeEspeciesList(list);
    for (let i = 1; i <= 8; i++) {
      const numEl = document.getElementById(`entEspNum${i}`);
      const descEl = document.getElementById(`entEspDesc${i}`);
      if (numEl) numEl.textContent = norm[i - 1].num;
      if (descEl) descEl.textContent = norm[i - 1].desc;
    }
    if (updateDraft) {
      entregaState.draftEspecies = norm;
    }
  }

  let especiesSaveTimer = null;
  function persistEntregaEspecies(immediate = false) {
    const doSave = () => {
      const especies = getEntregaEspecies();
      const targetId = entregaState.isHistoryPreview ? entregaState.recordId : activeRecordId;

      if (!entregaState.isHistoryPreview || (targetId && targetId === activeRecordId)) {
        entregaState.draftEspecies = especies;
      }

      if (targetId) {
        const list = getHistory();
        const idx = list.findIndex((r) => r.id === targetId);
        if (idx !== -1) {
          list[idx] = {
            ...list[idx],
            entregaEspecies: especies
          };
          setHistory(list);
        }
      }

      if (!entregaState.isHistoryPreview || (targetId && targetId === activeRecordId)) {
        saveFormToStorage();
      }
    };

    clearTimeout(especiesSaveTimer);
    if (immediate) doSave();
    else especiesSaveTimer = setTimeout(doSave, 220);
  }

  function renderEntregaChecks() {
    ['lector', 'toma', 'no_verificada'].forEach((val) => {
      const box = document.getElementById(`entregaBox_verificacion_${val}`);
      if (box) box.textContent = entregaState.verificacion === val ? 'X' : '';
    });
    ['SI', 'NO'].forEach((val) => {
      const box = document.getElementById(`entregaBox_leeEscribe_${val}`);
      if (box) box.textContent = entregaState.leeEscribe === val ? 'X' : '';
    });
  }

  function renderEntregaPhoto() {
    if (!entregaPhotoBox || !entregaPhotoImg) return;
    if (entregaState.photoDataUrl) {
      entregaPhotoImg.src = entregaState.photoDataUrl;
      entregaPhotoImg.classList.remove('hidden');
      btnEntregaSelectPhoto?.classList.add('hidden');
      entregaPhotoControls?.classList.remove('hidden');
      entregaPhotoBox.classList.add('has-photo');
    } else {
      entregaPhotoImg.removeAttribute('src');
      entregaPhotoImg.classList.add('hidden');
      btnEntregaSelectPhoto?.classList.remove('hidden');
      entregaPhotoControls?.classList.add('hidden');
      entregaPhotoBox.classList.remove('has-photo');
    }
  }

  function fitEntregaPageToScreen() {
    if (!entregaOverlay || entregaOverlay.classList.contains('hidden') || !entregaWordPage || !entregaPageScaler) return;
    const area = entregaOverlay.querySelector('.acta-scroll-area');
    if (!area) return;
    entregaPageScaler.style.transform = '';
    entregaPageScaler.style.height = '';
    const pageW = entregaWordPage.offsetWidth || 816;
    const pageH = entregaWordPage.offsetHeight || 1247;
    const availW = Math.max(280, area.clientWidth - 20);
    const scale = Math.min(1, availW / pageW);
    if (scale < 0.995) {
      entregaPageScaler.style.transform = `scale(${scale.toFixed(4)})`;
      entregaPageScaler.style.height = `${Math.ceil(pageH * scale)}px`;
    }
  }

  function populateEntregaFromGuia(d) {
    const tipo = getTipoIngreso(d);
    entregaState.calidad = tipo;
    actaState.calidad = tipo;
    if (entregaEl.tipoTitulo) entregaEl.tipoTitulo.textContent = tipo;
    if (entregaEl.tipoAntecedentes) entregaEl.tipoAntecedentes.textContent = tipo;

    const { nombres, apellidos } = splitNombresApellidos(d.nombresApellidos);
    if (entregaEl.nombres) entregaEl.nombres.textContent = nombres;
    if (entregaEl.apellidos) entregaEl.apellidos.textContent = apellidos;

    const ci = formatRutValue(d.cedulaIdentidad);
    if (entregaEl.tipoDoc) {
      if (ci.includes('PASAPORTE')) entregaEl.tipoDoc.value = 'PASAPORTE';
      else if (ci.includes('SIN ') || ci.includes('INDOCUMENTADO')) entregaEl.tipoDoc.value = 'SIN DOCUMENTO';
      else entregaEl.tipoDoc.value = 'CÉDULA DE IDENTIDAD';
    }
    if (entregaEl.numDoc) entregaEl.numDoc.textContent = ci;
    if (entregaEl.sexo && saludEl.sexo && saludEl.sexo.value) {
      entregaEl.sexo.value = saludEl.sexo.value;
    }

    const edadClean = cleanVal(d.edad);
    if (entregaEl.edad) entregaEl.edad.textContent = edadClean ? `${edadClean} AÑOS` : '';
    const fNac = [d.nacDia, d.nacMes, d.nacAnio].filter(Boolean).join('.');
    if (entregaEl.fechaNac) entregaEl.fechaNac.textContent = fNac;
    if (entregaEl.nacionalidad) entregaEl.nacionalidad.textContent = cleanVal(d.nacionalidad);

    // Sincronizar LEE Y ESCRIBE desde Acta de Salud si ya fue seleccionado; si no, según escolaridad
    if (saludState.checks.leeEscribe === 'SI' || saludState.checks.leeEscribe === 'NO') {
      entregaState.leeEscribe = saludState.checks.leeEscribe;
    } else {
      const esc = cleanVal(d.escolaridad);
      if (esc === 'SIN ESCOLARIDAD') entregaState.leeEscribe = 'NO';
      else if (esc) entregaState.leeEscribe = 'SI';
    }

    // Detalle del procedimiento desde la Guía
    if (entregaEl.nParte) entregaEl.nParte.textContent = cleanVal(d.infopol);
    if (entregaEl.tribunal) entregaEl.tribunal.textContent = cleanVal(d.tribunal);
    if (entregaEl.causa) entregaEl.causa.textContent = cleanVal(d.ruc) || cleanVal(d.rol);
    if (entregaEl.rit) entregaEl.rit.textContent = cleanVal(d.rit);
    if (entregaEl.delito) entregaEl.delito.textContent = cleanVal(d.detenidoPor);
    if (entregaEl.unidad && !cleanVal(entregaEl.unidad.textContent)) {
      entregaEl.unidad.textContent = 'BICRIM SAN JAVIER';
    }

    const now = new Date();
    const dd = d.fechaDia ? pad2(d.fechaDia) : pad2(now.getDate());
    const mesIdx = MONTHS_ES.indexOf(cleanVal(d.fechaMes));
    const mesShort = mesIdx >= 0 ? MONTHS_SHORT_ES[mesIdx] : MONTHS_SHORT_ES[now.getMonth()];
    const anioFull = cleanVal(d.fechaAnio) || String(now.getFullYear());
    const anioShort = `0${anioFull.slice(-2)}`;
    if (entregaEl.fecha) entregaEl.fecha.textContent = `${dd}.${mesShort}.${anioShort}`;

    // HORA: ingreso manual (no se autocompleta)

    renderEntregaChecks();
    renderEntregaPhoto();
    renderActaSignatures();
  }

  function openActaEntrega(customData = null, { skipAutoHistory = false, recordId = null, entregaEspecies = null } = {}) {
    const data = customData || getFormData();
    if (recordId) {
      // Abierto directo desde una tarjeta del Historial: cargar las especies propias de esa persona
      entregaState.isHistoryPreview = true;
      entregaState.recordId = recordId;
      const latestItem = getHistory().find((r) => r.id === recordId);
      const esp = latestItem && Array.isArray(latestItem.entregaEspecies)
        ? latestItem.entregaEspecies
        : (entregaEspecies || []);
      applyEntregaEspecies(esp, { updateDraft: recordId === activeRecordId });
    } else {
      // Abierto desde el formulario activo
      if (!skipAutoHistory && hasMeaningfulData(data)) {
        saveCurrentToHistory({ silent: true });
      }
      const prevWasHistory = entregaState.isHistoryPreview;
      entregaState.isHistoryPreview = false;
      entregaState.recordId = activeRecordId;
      if (prevWasHistory) {
        const activeItem = activeRecordId ? getHistory().find((r) => r.id === activeRecordId) : null;
        const esp = activeItem && Array.isArray(activeItem.entregaEspecies)
          ? activeItem.entregaEspecies
          : entregaState.draftEspecies;
        applyEntregaEspecies(esp, { updateDraft: true });
      }
    }
    populateEntregaFromGuia(data);

    closeModal(actasMenuModal);
    closeModal(historyModal);
    closeModal(shareModal);
    closeModal(previewModal);

    entregaOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(fitEntregaPageToScreen);
  }

  function closeActaEntrega() {
    persistEntregaEspecies(true);
    if (entregaState.isHistoryPreview) {
      // Restaurar las especies del borrador activo en memoria al salir de vista previa de otra persona
      entregaState.isHistoryPreview = false;
      entregaState.recordId = activeRecordId;
      applyEntregaEspecies(entregaState.draftEspecies, { updateDraft: false });
    }
    entregaOverlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  let cropDraft = { img: null, mode: 'cover', zoom: 1, offsetX: 0, offsetY: 0, dragging: false, lastX: 0, lastY: 0 };

  function getCropDrawMetrics(img, mode, zoom, cw, ch) {
    const baseScale = mode === 'contain'
      ? Math.min(cw / img.width, ch / img.height)
      : Math.max(cw / img.width, ch / img.height);
    const scale = baseScale * zoom;
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    return { drawW, drawH };
  }

  function clampCropOffsets() {
    if (!cropDraft.img || !photoCropCanvas) return;
    const cw = photoCropCanvas.width;
    const ch = photoCropCanvas.height;
    const { drawW, drawH } = getCropDrawMetrics(cropDraft.img, cropDraft.mode, cropDraft.zoom, cw, ch);
    const maxX = Math.max(0, (drawW - cw) / 2);
    const maxY = Math.max(0, (drawH - ch) / 2);
    if (cropDraft.mode === 'cover') {
      cropDraft.offsetX = Math.min(maxX, Math.max(-maxX, cropDraft.offsetX));
      cropDraft.offsetY = Math.min(maxY, Math.max(-maxY, cropDraft.offsetY));
    } else {
      const limitX = Math.max(cw * 0.45, maxX);
      const limitY = Math.max(ch * 0.45, maxY);
      cropDraft.offsetX = Math.min(limitX, Math.max(-limitX, cropDraft.offsetX));
      cropDraft.offsetY = Math.min(limitY, Math.max(-limitY, cropDraft.offsetY));
    }
  }

  function drawPhotoCropCanvas() {
    if (!photoCropCanvas || !photoCropCtx || !cropDraft.img) return;
    const cw = photoCropCanvas.width;
    const ch = photoCropCanvas.height;
    clampCropOffsets();
    const { drawW, drawH } = getCropDrawMetrics(cropDraft.img, cropDraft.mode, cropDraft.zoom, cw, ch);
    const dx = (cw - drawW) / 2 + cropDraft.offsetX;
    const dy = (ch - drawH) / 2 + cropDraft.offsetY;

    photoCropCtx.fillStyle = '#ffffff';
    photoCropCtx.fillRect(0, 0, cw, ch);
    photoCropCtx.imageSmoothingEnabled = true;
    photoCropCtx.imageSmoothingQuality = 'high';
    photoCropCtx.drawImage(cropDraft.img, dx, dy, drawW, drawH);
  }

  function syncCropModeButtons() {
    btnPhotoFitCover?.classList.toggle('photo-mode-active', cropDraft.mode === 'cover');
    btnPhotoFitContain?.classList.toggle('photo-mode-active', cropDraft.mode === 'contain');
    if (photoZoomRange) photoZoomRange.value = String(cropDraft.zoom);
  }

  function openPhotoCropModal(img, initialCrop = null) {
    if (!img || !photoCropModal) return;
    cropDraft.img = img;
    cropDraft.mode = initialCrop?.mode || 'cover';
    cropDraft.zoom = initialCrop?.zoom || 1;
    cropDraft.offsetX = initialCrop?.offsetX || 0;
    cropDraft.offsetY = initialCrop?.offsetY || 0;
    syncCropModeButtons();
    openModal(photoCropModal);
    requestAnimationFrame(drawPhotoCropCanvas);
  }

  function handleEntregaPhotoFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        openPhotoCropModal(img, { mode: 'cover', zoom: 1, offsetX: 0, offsetY: 0 });
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function initEntregaInteractions() {
    if (!entregaOverlay) return;

    btnOpenActaEntrega?.addEventListener('click', () => {
      closeModal(actasMenuModal);
      openActaEntrega(pendingActaSource.data, {
        skipAutoHistory: pendingActaSource.skipAutoHistory,
        recordId: pendingActaSource.recordId,
        entregaEspecies: pendingActaSource.entregaEspecies
      });
    });

    btnEntregaClose?.addEventListener('click', closeActaEntrega);
    btnEntregaPrint?.addEventListener('click', printEntregaOficio);
    btnEntregaDownloadPdf?.addEventListener('click', downloadEntregaPdf);
    btnEntregaSendPdf?.addEventListener('click', shareEntregaPdf);

    // Foto Carnet opcional + Ajuste táctil de encuadre y zoom
    btnEntregaSelectPhoto?.addEventListener('click', () => entregaPhotoInput?.click());
    btnEntregaAdjustPhoto?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (entregaState.photoSourceImg) {
        openPhotoCropModal(entregaState.photoSourceImg, entregaState.photoCrop);
      } else {
        entregaPhotoInput?.click();
      }
    });
    entregaPhotoImg?.addEventListener('click', () => {
      if (entregaState.photoSourceImg) {
        openPhotoCropModal(entregaState.photoSourceImg, entregaState.photoCrop);
      } else {
        entregaPhotoInput?.click();
      }
    });
    entregaPhotoInput?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) handleEntregaPhotoFile(f);
      e.target.value = '';
    });
    btnEntregaRemovePhoto?.addEventListener('click', (e) => {
      e.stopPropagation();
      entregaState.photoDataUrl = '';
      entregaState.photoSourceImg = null;
      entregaState.photoCrop = { mode: 'cover', zoom: 1, offsetX: 0, offsetY: 0 };
      renderEntregaPhoto();
    });

    // Eventos del modal de encuadre táctil
    if (photoCropStage && photoCropCanvas) {
      photoCropStage.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        photoCropStage.setPointerCapture(e.pointerId);
        cropDraft.dragging = true;
        cropDraft.lastX = e.clientX;
        cropDraft.lastY = e.clientY;
      });
      photoCropStage.addEventListener('pointermove', (e) => {
        if (!cropDraft.dragging) return;
        e.preventDefault();
        const rect = photoCropStage.getBoundingClientRect();
        const scaleX = photoCropCanvas.width / rect.width;
        const scaleY = photoCropCanvas.height / rect.height;
        cropDraft.offsetX += (e.clientX - cropDraft.lastX) * scaleX;
        cropDraft.offsetY += (e.clientY - cropDraft.lastY) * scaleY;
        cropDraft.lastX = e.clientX;
        cropDraft.lastY = e.clientY;
        drawPhotoCropCanvas();
      });
      const stopDrag = () => { cropDraft.dragging = false; };
      photoCropStage.addEventListener('pointerup', stopDrag);
      photoCropStage.addEventListener('pointercancel', stopDrag);
      photoCropStage.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.12 : -0.12;
        cropDraft.zoom = Math.min(3.5, Math.max(1, Number((cropDraft.zoom + delta).toFixed(2))));
        syncCropModeButtons();
        drawPhotoCropCanvas();
      }, { passive: false });
    }

    photoZoomRange?.addEventListener('input', () => {
      cropDraft.zoom = parseFloat(photoZoomRange.value) || 1;
      drawPhotoCropCanvas();
    });
    btnPhotoZoomOut?.addEventListener('click', () => {
      cropDraft.zoom = Math.max(1, Number((cropDraft.zoom - 0.15).toFixed(2)));
      syncCropModeButtons();
      drawPhotoCropCanvas();
    });
    btnPhotoZoomIn?.addEventListener('click', () => {
      cropDraft.zoom = Math.min(3.5, Number((cropDraft.zoom + 0.15).toFixed(2)));
      syncCropModeButtons();
      drawPhotoCropCanvas();
    });
    btnPhotoFitCover?.addEventListener('click', () => {
      cropDraft.mode = 'cover';
      cropDraft.zoom = 1;
      cropDraft.offsetX = 0;
      cropDraft.offsetY = 0;
      syncCropModeButtons();
      drawPhotoCropCanvas();
    });
    btnPhotoFitContain?.addEventListener('click', () => {
      cropDraft.mode = 'contain';
      cropDraft.zoom = 1;
      cropDraft.offsetX = 0;
      cropDraft.offsetY = 0;
      syncCropModeButtons();
      drawPhotoCropCanvas();
    });
    btnPhotoChangeFile?.addEventListener('click', () => entregaPhotoInput?.click());
    btnCancelPhotoCrop?.addEventListener('click', () => closeModal(photoCropModal));
    btnApplyPhotoCrop?.addEventListener('click', () => {
      if (!cropDraft.img || !photoCropCanvas) return;
      drawPhotoCropCanvas();
      entregaState.photoSourceImg = cropDraft.img;
      entregaState.photoCrop = {
        mode: cropDraft.mode,
        zoom: cropDraft.zoom,
        offsetX: cropDraft.offsetX,
        offsetY: cropDraft.offsetY
      };
      entregaState.photoDataUrl = photoCropCanvas.toDataURL('image/jpeg', 0.94);
      renderEntregaPhoto();
      closeModal(photoCropModal);
      showToast('Foto Carnet aplicada');
    });

    // Casillas Verificación de Identidad y Lee/Escribe
    document.querySelectorAll('[data-entrega-q]').forEach((opt) => {
      opt.addEventListener('click', () => {
        const q = opt.getAttribute('data-entrega-q');
        const val = opt.getAttribute('data-entrega-val');
        if (q === 'verificacion') {
          entregaState.verificacion = entregaState.verificacion === val ? '' : val;
        } else if (q === 'leeEscribe') {
          entregaState.leeEscribe = entregaState.leeEscribe === val ? '' : val;
        }
        renderEntregaChecks();
      });
    });

    // Mayúsculas automáticas en todos los campos editables inline del Acta de Entrega
    entregaOverlay.querySelectorAll('.acta-editable').forEach((el) => {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          el.blur();
        }
      });
      el.addEventListener('blur', () => {
        if (el.id === 'entregaNumDoc') {
          el.textContent = formatRutValue(el.textContent);
        } else {
          el.textContent = cleanVal(el.textContent);
        }
        if (el.id.startsWith('entEspNum') || el.id.startsWith('entEspDesc')) {
          persistEntregaEspecies(true);
        }
      });
      if (el.id.startsWith('entEspNum') || el.id.startsWith('entEspDesc')) {
        el.addEventListener('input', () => persistEntregaEspecies(false));
      }
    });

    window.addEventListener('resize', fitEntregaPageToScreen);
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('printing-entrega');
      fitEntregaPageToScreen();
    });
  }

  function getEntregaSnapshot() {
    const especies = [];
    for (let i = 1; i <= 8; i++) {
      especies.push({
        num: cleanVal(document.getElementById(`entEspNum${i}`)?.textContent),
        desc: cleanVal(document.getElementById(`entEspDesc${i}`)?.textContent)
      });
    }
    return {
      calidad: entregaState.calidad,
      verificacion: entregaState.verificacion,
      leeEscribe: entregaState.leeEscribe,
      photoDataUrl: entregaState.photoDataUrl,
      nombres: cleanVal(entregaEl.nombres?.textContent),
      apellidos: cleanVal(entregaEl.apellidos?.textContent),
      tipoDoc: cleanVal(entregaEl.tipoDoc?.value || 'CÉDULA DE IDENTIDAD'),
      numDoc: cleanVal(entregaEl.numDoc?.textContent),
      sexo: cleanVal(entregaEl.sexo?.value || ''),
      edad: cleanVal(entregaEl.edad?.textContent),
      fechaNac: cleanVal(entregaEl.fechaNac?.textContent),
      nacionalidad: cleanVal(entregaEl.nacionalidad?.textContent),
      nParte: cleanVal(entregaEl.nParte?.textContent),
      tribunal: cleanVal(entregaEl.tribunal?.textContent),
      causa: cleanVal(entregaEl.causa?.textContent),
      rit: cleanVal(entregaEl.rit?.textContent),
      delito: cleanVal(entregaEl.delito?.textContent),
      unidad: cleanVal(entregaEl.unidad?.textContent) || 'BICRIM SAN JAVIER',
      fecha: cleanVal(entregaEl.fecha?.textContent),
      hora: cleanVal(entregaEl.hora?.textContent),
      especies,
      entregaNombre: cleanVal(entregaEl.entregaNombre?.textContent),
      recibeNombre: cleanVal(entregaEl.recibeNombre?.textContent),
      signatures: {
        entrega: actaState.signatures.entrega_entrega,
        recibe: actaState.signatures.entrega_recibe
      }
    };
  }

  function buildEntregaPdfFilename(snap) {
    const full = [snap.nombres, snap.apellidos].filter(Boolean).join('_') || 'SIN_NOMBRE';
    const nombre = full
      .replace(/[^A-Z0-9Ñ]+/g, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 36);
    return `ACTA_ENTREGA_${snap.calidad}_${nombre}.pdf`;
  }

  function printEntregaOficio() {
    document.body.classList.add('printing-entrega');
    setTimeout(() => window.print(), 80);
  }

  async function buildEntregaVectorPdfBlob(snap) {
    // Hoja Oficio Chileno: 216 x 330 mm (612 x 936 pt), margen izq 36mm (102 pt), der 15mm (42.5 pt)
    const pageW = 612;
    const pageH = 936;
    const marginL = 102;
    const marginR = 42.5;
    const contentW = pageW - marginL - marginR; // 467.5 pt

    const mCanvas = document.createElement('canvas');
    const mCtx = mCanvas.getContext('2d');
    function measurePt(text, size, bold = false) {
      mCtx.font = `${bold ? 'bold ' : ''}${size}px Arial, Helvetica, sans-serif`;
      return mCtx.measureText(text || '').width;
    }

    const ops = [];
    const imgObjects = [];
    let nextImgId = 7;

    // Foto carnet opcional en esquina superior derecha
    if (snap.photoDataUrl) {
      const photoBytes = dataUrlToUint8Array(snap.photoDataUrl);
      const photoObj = { bytes: photoBytes, width: 360, height: 414, objId: nextImgId++, name: '/ImEPhoto' };
      imgObjects.push(photoObj);
      const pw = 84;
      const ph = 96.6;
      const px = pageW - marginR - pw - 6;
      const pyTop = 38;
      ops.push({ type: 'image', name: photoObj.name, x: px, yPdf: Number((pageH - (pyTop + ph)).toFixed(2)), w: pw, h: ph });
      ops.push({ type: 'rect', x: px, yTop: pyTop, w: pw, h: ph, lw: 0.7 });
    }

    let y = 48;

    // 1. Encabezado institucional
    const instTxt = 'POLICÍA DE INVESTIGACIONES DE CHILE';
    const unitTxt = sanitizeWinAnsi(getUnitTitle());
    const instW = measurePt(instTxt, 11, true);
    const unitW = measurePt(unitTxt, 9.4, true);
    ops.push({ type: 'text', x: marginL, y, size: 11, bold: true, text: instTxt });
    ops.push({ type: 'text', x: marginL + (instW - unitW) / 2, y: y + 13, size: 9.4, bold: true, text: unitTxt });

    y += 42;

    // 2. Título principal centrado y subrayado
    const title = `ACTA DE ENTREGA DE ${snap.calidad}`;
    const titleW = measurePt(title, 11, true);
    const titleX = marginL + (contentW - titleW) / 2;
    ops.push({ type: 'text', x: titleX, y, size: 11, bold: true, text: title });
    ops.push({ type: 'line', x1: titleX, y1: y + 2.2, x2: titleX + titleW, y2: y + 2.2, lw: 1 });
    y += 38;

    // 3. ANTECEDENTES — Tabla 1 (4 filas)
    ops.push({ type: 'text', x: marginL, y, size: 9.2, bold: true, text: `ANTECEDENTES DEL ${snap.calidad}` });
    y += 7;

    const col1W = contentW * 0.332;
    const col2W = contentW - col1W;
    const rowH = 19;

    function draw2ColTable(rows) {
      rows.forEach((r) => {
        ops.push({ type: 'rect', x: marginL, yTop: y, w: col1W, h: rowH, lw: 0.75 });
        ops.push({ type: 'rect', x: marginL + col1W, yTop: y, w: col2W, h: rowH, lw: 0.75 });
        ops.push({ type: 'text', x: marginL + 5, y: y + 12.8, size: 8.8, bold: true, text: r.label });
        if (r.val) {
          ops.push({ type: 'text', x: marginL + col1W + 6, y: y + 12.8, size: 8.8, bold: true, text: r.val });
        }
        y += rowH;
      });
    }

    draw2ColTable([
      { label: 'NOMBRES', val: snap.nombres },
      { label: 'APELLIDOS', val: snap.apellidos },
      { label: 'TIPO DOC. IDENTIFICACIÓN', val: snap.tipoDoc },
      { label: 'N° DOC. IDENTIFICACIÓN', val: snap.numDoc }
    ]);

    function drawBoxCheck(x, baselineY, checked, w = 18, h = 14) {
      ops.push({ type: 'rect', x, yTop: baselineY - h + 3, w, h, lw: 0.75 });
      if (checked) {
        const xw = measurePt('X', 9.8, true);
        ops.push({ type: 'text', x: x + (w - xw) / 2, y: baselineY - 0.5, size: 9.8, bold: true, text: 'X' });
      }
    }

    // 4. VERIFICACION DE IDENTIDAD
    y += 16;
    const verifOpts = [
      { key: 'lector', text: 'LECTOR DE HUELLA DACTILAR' },
      { key: 'toma', text: 'TOMA HUELLA DACTILAR' },
      { key: 'no_verificada', text: 'NO VERIFICADA' }
    ];
    ops.push({ type: 'text', x: marginL + 4, y: y + 16, size: 8.6, bold: true, text: 'VERIFICACION DE IDENTIDAD' });
    verifOpts.forEach((o) => {
      drawBoxCheck(marginL + col1W, y, snap.verificacion === o.key, 18, 13.5);
      ops.push({ type: 'text', x: marginL + col1W + 26, y, size: 8.6, bold: true, text: o.text });
      y += 16;
    });
    y += 4;

    // 5. Tabla 2: Datos personales
    draw2ColTable([
      { label: 'SEXO', val: snap.sexo },
      { label: 'EDAD', val: snap.edad },
      { label: 'FECHA DE NACIMIENTO', val: snap.fechaNac },
      { label: 'NACIONALIDAD', val: snap.nacionalidad }
    ]);

    // 6. LEE Y ESCRIBE
    y += 18;
    ops.push({ type: 'text', x: marginL + 4, y, size: 9, bold: true, text: 'LEE Y ESCRIBE' });
    const leeSiX = marginL + col1W + 6;
    const leeNoX = leeSiX + 96;
    ops.push({ type: 'text', x: leeSiX, y, size: 8.8, bold: false, text: 'SI' });
    drawBoxCheck(leeSiX + 16, y, snap.leeEscribe === 'SI', 20, 15);
    ops.push({ type: 'text', x: leeNoX, y, size: 8.8, bold: false, text: 'NO' });
    drawBoxCheck(leeNoX + 20, y, snap.leeEscribe === 'NO', 20, 15);
    y += 22;

    // 7. DETALLE: (Tabla 3 columnas)
    ops.push({ type: 'text', x: marginL, y, size: 10.4, bold: true, text: 'DETALLE:' });
    y += 7;

    const det1W = contentW * 0.332;
    const det2W = contentW * 0.313;
    const det3W = contentW - det1W - det2W;
    const detRH = 19.5;

    // Fila 1: N° PARTE | TRIBUNAL
    ops.push({ type: 'rect', x: marginL, yTop: y, w: det1W, h: detRH, lw: 0.75 });
    ops.push({ type: 'rect', x: marginL + det1W, yTop: y, w: det2W + det3W, h: detRH, lw: 0.75 });
    ops.push({ type: 'text', x: marginL + 5, y: y + 13, size: 8.8, bold: true, text: `N° PARTE: ${snap.nParte}` });
    ops.push({ type: 'text', x: marginL + det1W + 5, y: y + 13, size: 8.8, bold: true, text: `TRIBUNAL : ${snap.tribunal}` });
    y += detRH;

    // Fila 2: CAUSA | RIT
    ops.push({ type: 'rect', x: marginL, yTop: y, w: det1W, h: detRH, lw: 0.75 });
    ops.push({ type: 'rect', x: marginL + det1W, yTop: y, w: det2W + det3W, h: detRH, lw: 0.75 });
    ops.push({ type: 'text', x: marginL + 5, y: y + 13, size: 8.8, bold: true, text: `CAUSA ${snap.causa}` });
    ops.push({ type: 'text', x: marginL + det1W + 5, y: y + 13, size: 8.8, bold: true, text: `RIT ${snap.rit}` });
    y += detRH;

    // Fila 3: DELITO O FALTA
    ops.push({ type: 'rect', x: marginL, yTop: y, w: det1W, h: detRH, lw: 0.75 });
    ops.push({ type: 'rect', x: marginL + det1W, yTop: y, w: det2W + det3W, h: detRH, lw: 0.75 });
    ops.push({ type: 'text', x: marginL + 5, y: y + 13, size: 8.8, bold: true, text: 'DELITO O FALTA' });
    if (snap.delito) ops.push({ type: 'text', x: marginL + det1W + 5, y: y + 13, size: 8.8, bold: true, text: snap.delito });
    y += detRH;

    // Fila 4: UNIDAD POLICIAL
    ops.push({ type: 'rect', x: marginL, yTop: y, w: det1W, h: detRH, lw: 0.75 });
    ops.push({ type: 'rect', x: marginL + det1W, yTop: y, w: det2W + det3W, h: detRH, lw: 0.75 });
    ops.push({ type: 'text', x: marginL + 5, y: y + 13, size: 8.8, bold: true, text: 'UNIDAD POLICIAL' });
    if (snap.unidad) ops.push({ type: 'text', x: marginL + det1W + 5, y: y + 13, size: 8.8, bold: true, text: snap.unidad });
    y += detRH;

    // Fila 5: FECHA DE ENTREGA | fecha | HORA: hora
    ops.push({ type: 'rect', x: marginL, yTop: y, w: det1W, h: detRH, lw: 0.75 });
    ops.push({ type: 'rect', x: marginL + det1W, yTop: y, w: det2W, h: detRH, lw: 0.75 });
    ops.push({ type: 'rect', x: marginL + det1W + det2W, yTop: y, w: det3W, h: detRH, lw: 0.75 });
    ops.push({ type: 'text', x: marginL + 5, y: y + 13, size: 8.8, bold: true, text: 'FECHA DE ENTREGA' });
    if (snap.fecha) ops.push({ type: 'text', x: marginL + det1W + 5, y: y + 13, size: 8.8, bold: true, text: snap.fecha });
    ops.push({ type: 'text', x: marginL + det1W + det2W + 5, y: y + 13, size: 8.8, bold: true, text: `HORA: ${snap.hora}` });
    y += detRH + 18;

    // 8. DETALLE ESPECIES: (8 filas)
    ops.push({ type: 'text', x: marginL, y, size: 9.2, bold: true, text: 'DETALLE ESPECIES:' });
    y += 7;

    const espNumW = contentW * 0.065;
    const espDescW = contentW - espNumW;
    const espRH = 17.5;
    snap.especies.forEach((esp) => {
      ops.push({ type: 'rect', x: marginL, yTop: y, w: espNumW, h: espRH, lw: 0.75 });
      ops.push({ type: 'rect', x: marginL + espNumW, yTop: y, w: espDescW, h: espRH, lw: 0.75 });
      if (esp.num) {
        const nw = measurePt(esp.num, 8.6, true);
        ops.push({ type: 'text', x: marginL + Math.max(2, (espNumW - nw) / 2), y: y + 12, size: 8.6, bold: true, text: esp.num });
      }
      if (esp.desc) {
        ops.push({ type: 'text', x: marginL + espNumW + 5, y: y + 12, size: 8.6, bold: false, text: esp.desc });
      }
      y += espRH;
    });

    // 9. Firmas ENTREGA y RECIBE
    const sigMap = {};
    for (const k of ['entrega', 'recibe']) {
      if (snap.signatures[k]) {
        const jpeg = await buildSignatureJpegBytes(snap.signatures[k]);
        if (jpeg) {
          const obj = { ...jpeg, objId: nextImgId++, name: `/ImES${k}` };
          imgObjects.push(obj);
          sigMap[k] = obj;
        }
      }
    }

    const sigBotY = Math.max(y + 92, 838);
    const sigLineW = 165;
    const entX = marginL + 10;
    const recX = pageW - marginR - sigLineW - 10;

    [
      { key: 'entrega', x: entX, role: 'ENTREGA', optName: snap.entregaNombre },
      { key: 'recibe', x: recX, role: 'RECIBE', optName: snap.recibeNombre }
    ].forEach((col) => {
      const im = sigMap[col.key];
      if (im) {
        const maxW = sigLineW - 14;
        const maxH = 46;
        const ratio = Math.min(maxW / im.width, maxH / im.height);
        const drawW = Number((im.width * ratio).toFixed(2));
        const drawH = Number((im.height * ratio).toFixed(2));
        const drawX = Number((col.x + (sigLineW - drawW) / 2).toFixed(2));
        const drawPdfY = Number((pageH - (sigBotY - 1)).toFixed(2));
        ops.push({ type: 'image', name: im.name, x: drawX, yPdf: drawPdfY, w: drawW, h: drawH });
      }
      ops.push({ type: 'line', x1: col.x, y1: sigBotY, x2: col.x + sigLineW, y2: sigBotY, lw: 0.9 });
      const rw = measurePt(col.role, 9, true);
      ops.push({ type: 'text', x: col.x + (sigLineW - rw) / 2, y: sigBotY + 13, size: 9, bold: true, text: col.role });
      const sub = '(Nombre, Grado y Firma)';
      const sw = measurePt(sub, 8.2, false);
      ops.push({ type: 'text', x: col.x + (sigLineW - sw) / 2, y: sigBotY + 23.5, size: 8.2, bold: false, text: sub });
      if (col.optName) {
        const onw = measurePt(col.optName, 8.4, true);
        ops.push({ type: 'text', x: col.x + (sigLineW - onw) / 2, y: sigBotY + 35, size: 8.4, bold: true, text: col.optName });
      }
    });

    // Construir stream PDF
    const asciiEnc = new TextEncoder();
    const streamChunks = [];
    function pushStreamStr(s) { streamChunks.push(asciiEnc.encode(s)); }
    pushStreamStr('0 0 0 rg 0 0 0 RG\n');

    ops.forEach((op) => {
      if (op.type === 'image') {
        pushStreamStr(`q\n${op.w} 0 0 ${op.h} ${op.x} ${op.yPdf} cm\n${op.name} Do\nQ\n`);
      } else if (op.type === 'line') {
        const py1 = (pageH - op.y1).toFixed(2);
        const py2 = (pageH - op.y2).toFixed(2);
        pushStreamStr(`${op.lw} w ${op.x1.toFixed(2)} ${py1} m ${op.x2.toFixed(2)} ${py2} l S\n`);
      } else if (op.type === 'rect') {
        const pyBottom = (pageH - (op.yTop + op.h)).toFixed(2);
        pushStreamStr(`${op.lw} w ${op.x.toFixed(2)} ${pyBottom} ${op.w.toFixed(2)} ${op.h.toFixed(2)} re S\n`);
      } else if (op.type === 'text') {
        const py = (pageH - op.y).toFixed(2);
        const fontRef = op.bold ? '/F2' : '/F1';
        pushStreamStr(`BT ${fontRef} ${op.size} Tf 1 0 0 1 ${op.x.toFixed(2)} ${py} Tm `);
        streamChunks.push(encodeWinAnsiPdfLiteral(op.text));
        pushStreamStr(' Tj ET\n');
      }
    });

    let streamLen = 0;
    streamChunks.forEach((c) => { streamLen += c.length; });
    const contentBytes = new Uint8Array(streamLen);
    let pos = 0;
    streamChunks.forEach((c) => { contentBytes.set(c, pos); pos += c.length; });

    const pdfChunks = [];
    let byteOffset = 0;
    function pushBytes(u8) { pdfChunks.push(u8); byteOffset += u8.length; }
    function pushStr(s) { pushBytes(asciiEnc.encode(s)); }

    const totalObjs = 6 + imgObjects.length;
    const offsets = [0];

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    offsets[1] = byteOffset;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    offsets[2] = byteOffset;
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    const xobjStr = imgObjects.length
      ? ` /XObject << ${imgObjects.map((im) => `${im.name} ${im.objId} 0 R`).join(' ')} >>`
      : '';
    offsets[3] = byteOffset;
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
      `/Resources << /Font << /F1 4 0 R /F2 5 0 R >>${xobjStr} >> /Contents 6 0 R >>\nendobj\n`
    );

    offsets[4] = byteOffset;
    pushStr('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[5] = byteOffset;
    pushStr('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[6] = byteOffset;
    pushStr(`6 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('endstream\nendobj\n');

    imgObjects.forEach((im) => {
      offsets[im.objId] = byteOffset;
      pushStr(
        `${im.objId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.width} /Height ${im.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`
      );
      pushBytes(im.bytes);
      pushStr('\nendstream\nendobj\n');
    });

    const xrefOffset = byteOffset;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

    return new Blob(pdfChunks, { type: 'application/pdf' });
  }

  async function downloadEntregaPdf() {
    try {
      showToast('Generando PDF Acta de Entrega...');
      const snap = getEntregaSnapshot();
      const blob = await buildEntregaVectorPdfBlob(snap);
      downloadBlob(blob, buildEntregaPdfFilename(snap));
      showToast('PDF Acta de Entrega descargado');
    } catch (_) {
      showToast('Error al generar el PDF de Entrega');
    }
  }

  async function shareEntregaPdf() {
    try {
      showToast('Generando PDF Acta de Entrega...');
      const snap = getEntregaSnapshot();
      const blob = await buildEntregaVectorPdfBlob(snap);
      const filename = buildEntregaPdfFilename(snap);
      const file = new File([blob], filename, { type: 'application/pdf' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `ACTA DE ENTREGA DE ${snap.calidad} - BICRIM SAN JAVIER`,
          text: `ACTA DE ENTREGA DE ${snap.calidad}: ${[snap.nombres, snap.apellidos].filter(Boolean).join(' ') || 'DOCUMENTO OFICIAL'}`,
          files: [file]
        });
        showToast('PDF Acta de Entrega enviado');
      } else {
        downloadBlob(blob, filename);
        showToast('PDF descargado. Adjúntalo para enviar.', 3600);
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showToast('Error al compartir el PDF de Entrega');
    }
  }

  // ==================== ACTA VIRTUAL REGISTRO DE VESTIMENTAS (2 PÁGINAS OFICIO) ====================
  const btnOpenActaVestimenta = document.getElementById('btnOpenActaVestimenta');
  const vestimentaOverlay = document.getElementById('vestimentaOverlay');
  const vestScaler1 = document.getElementById('vestScaler1');
  const vestScaler2 = document.getElementById('vestScaler2');
  const vestPage1 = document.getElementById('vestPage1');
  const vestPage2 = document.getElementById('vestPage2');
  const btnVestClose = document.getElementById('btnVestClose');
  const btnVestSendPdf = document.getElementById('btnVestSendPdf');
  const btnVestDownloadPdf = document.getElementById('btnVestDownloadPdf');
  const btnVestPrint = document.getElementById('btnVestPrint');

  const vestEl = {
    unidadHeader: document.getElementById('vestUnidadHeader'),
    anexoNum: document.getElementById('vestAnexoNum'),
    anexoAnio: document.getElementById('vestAnexoAnio'),
    nombre: document.getElementById('vestNombre'),
    run: document.getElementById('vestRun'),
    aFecha: document.getElementById('vestAFecha'),
    aHoraH: document.getElementById('vestAHoraH'),
    aHoraM: document.getElementById('vestAHoraM'),
    aCiudadLugar: document.getElementById('vestACiudadLugar'),
    a1Det1: document.getElementById('vestA1Det1'),
    a1Det2: document.getElementById('vestA1Det2'),
    a2Det1: document.getElementById('vestA2Det1'),
    a2Det2: document.getElementById('vestA2Det2'),
    a3Resultado: document.getElementById('vestA3Resultado'),
    a3Obs: document.getElementById('vestA3Obs'),
    p1F1Grado: document.getElementById('vestP1F1Grado'),
    p1F1Nombre: document.getElementById('vestP1F1Nombre'),
    p1F2Grado: document.getElementById('vestP1F2Grado'),
    p1F2Nombre: document.getElementById('vestP1F2Nombre'),
    b1Ciudad: document.getElementById('vestB1Ciudad'),
    b1Dia: document.getElementById('vestB1Dia'),
    b1Mes: document.getElementById('vestB1Mes'),
    b1Anio: document.getElementById('vestB1Anio'),
    b1HoraH: document.getElementById('vestB1HoraH'),
    b1HoraM: document.getElementById('vestB1HoraM'),
    b1Dependencias: document.getElementById('vestB1Dependencias'),
    b1_1Det1: document.getElementById('vestB1_1Det1'),
    b1_1Det2: document.getElementById('vestB1_1Det2'),
    b1_2Det1: document.getElementById('vestB1_2Det1'),
    b1_2Det2: document.getElementById('vestB1_2Det2'),
    b1Obs: document.getElementById('vestB1Obs'),
    b2Fecha: document.getElementById('vestB2Fecha'),
    b2HoraH: document.getElementById('vestB2HoraH'),
    b2HoraM: document.getElementById('vestB2HoraM'),
    b2CiudadLugar: document.getElementById('vestB2CiudadLugar'),
    b2Res1: document.getElementById('vestB2Res1'),
    b2Res2: document.getElementById('vestB2Res2'),
    b2Obs: document.getElementById('vestB2Obs'),
    p2F1Grado: document.getElementById('vestP2F1Grado'),
    p2F1Nombre: document.getElementById('vestP2F1Nombre'),
    p2F2Grado: document.getElementById('vestP2F2Grado'),
    p2F2Nombre: document.getElementById('vestP2F2Nombre')
  };

  const vestState = {
    calidad: 'DETENIDO',
    checks: {
      a1: '',
      a2: '',
      b1_1: '',
      b1_2: '',
      b2_tipo: ''
    }
  };

  function getVestDynamicWords(calidad) {
    const isArr = calidad === 'ARRESTADO';
    return {
      DETENIDOS: isArr ? 'ARRESTADOS' : 'DETENIDOS',
      Detenido: isArr ? 'Arrestado' : 'Detenido',
      detenido: isArr ? 'arrestado' : 'detenido',
      lugar_detencion: isArr ? 'En el Lugar del Arresto:' : 'En el Lugar de la Detención:',
      persona_detenida: isArr ? 'la persona arrestada' : 'la persona detenida'
    };
  }

  function renderVestDynamicWords() {
    if (!vestimentaOverlay) return;
    const words = getVestDynamicWords(vestState.calidad);
    vestimentaOverlay.querySelectorAll('[data-vest-dyn]').forEach((el) => {
      const key = el.getAttribute('data-vest-dyn');
      if (words[key]) el.textContent = words[key];
    });
  }

  function renderVestChecks() {
    ['a1', 'a2', 'b1_1', 'b1_2'].forEach((q) => {
      const bSi = document.getElementById(`vestBox_${q}_si`);
      const bNo = document.getElementById(`vestBox_${q}_no`);
      if (bSi) bSi.textContent = vestState.checks[q] === 'si' ? 'X' : '';
      if (bNo) bNo.textContent = vestState.checks[q] === 'no' ? 'X' : '';
    });
    const bSup = document.getElementById('vestBox_b2_tipo_superficial');
    const bDet = document.getElementById('vestBox_b2_tipo_detallado');
    if (bSup) bSup.textContent = vestState.checks.b2_tipo === 'superficial' ? 'X' : '';
    if (bDet) bDet.textContent = vestState.checks.b2_tipo === 'detallado' ? 'X' : '';
  }

  function fitVestPagesToScreen() {
    if (!vestimentaOverlay || vestimentaOverlay.classList.contains('hidden')) return;
    const area = vestimentaOverlay.querySelector('.acta-scroll-area');
    if (!area) return;
    const availW = Math.max(280, area.clientWidth - 20);
    [
      [vestScaler1, vestPage1],
      [vestScaler2, vestPage2]
    ].forEach(([scaler, page]) => {
      if (!scaler || !page) return;
      scaler.style.transform = '';
      scaler.style.height = '';
      const pw = page.offsetWidth || 816;
      const ph = page.offsetHeight || 1247;
      const scale = Math.min(1, availW / pw);
      if (scale < 0.995) {
        scaler.style.transform = `scale(${scale.toFixed(4)})`;
        scaler.style.height = `${Math.ceil(ph * scale)}px`;
      }
    });
  }

  function populateVestimentaFromGuia(d) {
    const tipo = getTipoIngreso(d);
    vestState.calidad = tipo;
    actaState.calidad = tipo;
    syncAnexosByTipo(tipo);
    renderVestDynamicWords();

    if (vestEl.nombre) vestEl.nombre.textContent = cleanVal(d.nombresApellidos);
    if (vestEl.run) vestEl.run.textContent = formatRutValue(d.cedulaIdentidad);

    const now = new Date();
    const dd = d.fechaDia ? pad2(d.fechaDia) : pad2(now.getDate());
    const mesIdx = MONTHS_ES.indexOf(cleanVal(d.fechaMes));
    const mm = mesIdx >= 0 ? pad2(mesIdx + 1) : pad2(now.getMonth() + 1);
    const mesRaw = cleanVal(d.fechaMes) || MONTHS_ES[now.getMonth()];
    const mesCap = mesRaw.charAt(0).toLocaleUpperCase('es-CL') + mesRaw.slice(1).toLocaleLowerCase('es-CL');
    const anio = cleanVal(d.fechaAnio) || String(now.getFullYear());
    const fechaSlash = `${dd}/${mm}/${anio}`;

    const hh = d.horaHH ? pad2(d.horaHH) : pad2(now.getHours());
    const mi = d.horaMM ? pad2(d.horaMM) : pad2(now.getMinutes());
    // El Acta de Información de Derechos suma +10 min a la hora base de la Guía;
    // el Acta de Registro de Vestimentas suma +20 min a la Guía (+10 min respecto del Acta de Derechos).
    const plus20 = addMinutesToTime(hh, mi, 20);

    // a) Lugar de la Detención / Arresto (+20 min respecto de la Guía / +10 min respecto de Derechos)
    if (vestEl.aFecha) vestEl.aFecha.textContent = fechaSlash;
    if (vestEl.aHoraH) vestEl.aHoraH.textContent = plus20.hh;
    if (vestEl.aHoraM) vestEl.aHoraM.textContent = plus20.mm;
    const lugarDet = cleanVal(d.lugarDetencion);
    const comuna = cleanVal(d.comuna);
    const ciudadLugar = lugarDet
      ? (comuna && !lugarDet.includes(comuna) ? `${comuna}, ${lugarDet}` : lugarDet)
      : (comuna || 'SAN JAVIER');
    if (vestEl.aCiudadLugar) vestEl.aCiudadLugar.textContent = ciudadLugar;

    // b1) En la Unidad Policial (hora en blanco para llenado manual)
    if (vestEl.b1Ciudad && !cleanVal(vestEl.b1Ciudad.textContent)) vestEl.b1Ciudad.textContent = 'SAN JAVIER';
    if (vestEl.b1Dia) vestEl.b1Dia.textContent = dd;
    if (vestEl.b1Mes) vestEl.b1Mes.textContent = mesCap;
    if (vestEl.b1Anio) vestEl.b1Anio.textContent = anio;
    if (vestEl.b1Dependencias && !cleanVal(vestEl.b1Dependencias.textContent)) {
      vestEl.b1Dependencias.textContent = 'BICRIM SAN JAVIER';
    }

    // b2) Registro en Unidad (hora en blanco para llenado manual)
    if (vestEl.b2Fecha) vestEl.b2Fecha.textContent = fechaSlash;
    if (vestEl.b2CiudadLugar && !cleanVal(vestEl.b2CiudadLugar.textContent)) {
      vestEl.b2CiudadLugar.textContent = 'SAN JAVIER, BICRIM SAN JAVIER';
    }

    renderVestChecks();
    renderActaSignatures();
  }

  function openActaVestimenta(customData = null, { skipAutoHistory = false } = {}) {
    const data = customData || getFormData();
    if (!skipAutoHistory && hasMeaningfulData(data)) {
      saveCurrentToHistory({ silent: true });
    }
    populateVestimentaFromGuia(data);

    closeModal(actasMenuModal);
    closeModal(historyModal);
    closeModal(shareModal);
    closeModal(previewModal);

    vestimentaOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(fitVestPagesToScreen);
  }

  function closeActaVestimenta() {
    vestimentaOverlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function initVestimentaInteractions() {
    if (!vestimentaOverlay) return;

    // Limpiar posible borrador antiguo v1 del acta independiente si existiera en este origen
    try {
      localStorage.removeItem('acta_registro_vestimentas_draft_v1');
    } catch (_) {}

    btnOpenActaVestimenta?.addEventListener('click', () => {
      closeModal(actasMenuModal);
      openActaVestimenta(pendingActaSource.data, { skipAutoHistory: pendingActaSource.skipAutoHistory });
    });

    btnVestClose?.addEventListener('click', closeActaVestimenta);
    btnVestPrint?.addEventListener('click', printVestimentaOficio);
    btnVestDownloadPdf?.addEventListener('click', downloadVestimentaPdf);
    btnVestSendPdf?.addEventListener('click', shareVestimentaPdf);

    // Casillas táctiles X
    document.querySelectorAll('[data-vest-q]').forEach((opt) => {
      opt.addEventListener('click', () => {
        const q = opt.getAttribute('data-vest-q');
        const val = opt.getAttribute('data-vest-val');
        vestState.checks[q] = vestState.checks[q] === val ? '' : val;
        renderVestChecks();
      });
    });

    const vestHourIds = new Set(['vestAHoraH', 'vestB1HoraH', 'vestB2HoraH']);
    const vestMinIds = new Set(['vestAHoraM', 'vestB1HoraM', 'vestB2HoraM']);

    // Edición inline en MAYÚSCULAS (respetando mes capitalizado, encabezado unidad y campos numéricos de hora)
    vestimentaOverlay.querySelectorAll('.acta-editable').forEach((el) => {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          el.blur();
        }
      });
      el.addEventListener('blur', () => {
        if (el.id === 'vestUnidadHeader') return;
        if (vestHourIds.has(el.id) || vestMinIds.has(el.id)) {
          const digits = (el.textContent || '').replace(/\D/g, '').slice(0, 2);
          if (!digits) {
            el.textContent = '';
            return;
          }
          const max = vestHourIds.has(el.id) ? 23 : 59;
          el.textContent = pad2(Math.min(max, parseInt(digits, 10) || 0));
          return;
        }
        if (el.id === 'vestB1Mes') {
          const raw = cleanVal(el.textContent);
          el.textContent = raw ? raw.charAt(0).toLocaleUpperCase('es-CL') + raw.slice(1).toLocaleLowerCase('es-CL') : '';
        } else if (el.id === 'vestRun') {
          el.textContent = formatRutValue(el.textContent);
        } else {
          el.textContent = cleanVal(el.textContent);
        }
      });
    });

    window.addEventListener('resize', fitVestPagesToScreen);
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('printing-vestimenta');
      fitVestPagesToScreen();
    });
  }

  function getVestimentaSnapshot() {
    const val = (el) => cleanVal(el?.textContent);
    const raw = (el) => (el?.textContent || '').trim();
    return {
      calidad: vestState.calidad,
      checks: { ...vestState.checks },
      unidadHeader: raw(vestEl.unidadHeader) || 'Brigada de Investigación Criminal San Javier',
      anexoNum: val(vestEl.anexoNum),
      anexoAnio: val(vestEl.anexoAnio),
      nombre: val(vestEl.nombre),
      run: val(vestEl.run),
      aFecha: val(vestEl.aFecha),
      aHoraH: val(vestEl.aHoraH),
      aHoraM: val(vestEl.aHoraM),
      aCiudadLugar: val(vestEl.aCiudadLugar),
      a1Det1: val(vestEl.a1Det1),
      a1Det2: val(vestEl.a1Det2),
      a2Det1: val(vestEl.a2Det1),
      a2Det2: val(vestEl.a2Det2),
      a3Resultado: val(vestEl.a3Resultado),
      a3Obs: val(vestEl.a3Obs),
      p1F1Grado: val(vestEl.p1F1Grado),
      p1F1Nombre: val(vestEl.p1F1Nombre),
      p1F2Grado: val(vestEl.p1F2Grado),
      p1F2Nombre: val(vestEl.p1F2Nombre),
      b1Ciudad: val(vestEl.b1Ciudad),
      b1Dia: val(vestEl.b1Dia),
      b1Mes: raw(vestEl.b1Mes),
      b1Anio: val(vestEl.b1Anio),
      b1HoraH: val(vestEl.b1HoraH),
      b1HoraM: val(vestEl.b1HoraM),
      b1Dependencias: val(vestEl.b1Dependencias),
      b1_1Det1: val(vestEl.b1_1Det1),
      b1_1Det2: val(vestEl.b1_1Det2),
      b1_2Det1: val(vestEl.b1_2Det1),
      b1_2Det2: val(vestEl.b1_2Det2),
      b1Obs: val(vestEl.b1Obs),
      b2Fecha: val(vestEl.b2Fecha),
      b2HoraH: val(vestEl.b2HoraH),
      b2HoraM: val(vestEl.b2HoraM),
      b2CiudadLugar: val(vestEl.b2CiudadLugar),
      b2Res1: val(vestEl.b2Res1),
      b2Res2: val(vestEl.b2Res2),
      b2Obs: val(vestEl.b2Obs),
      p2F1Grado: val(vestEl.p2F1Grado),
      p2F1Nombre: val(vestEl.p2F1Nombre),
      p2F2Grado: val(vestEl.p2F2Grado),
      p2F2Nombre: val(vestEl.p2F2Nombre),
      signatures: {
        p1_func1: actaState.signatures.vest_p1_func1,
        p1_func2: actaState.signatures.vest_p1_func2,
        detenido: actaState.signatures.vest_detenido,
        p2_func1: actaState.signatures.vest_p2_func1,
        p2_func2: actaState.signatures.vest_p2_func2
      }
    };
  }

  function buildVestimentaPdfFilename(snap) {
    const nombre = (snap.nombre || 'SIN_NOMBRE')
      .replace(/[^A-Z0-9Ñ]+/g, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 36);
    const anexoPart = snap.anexoNum ? `_ANEXO_${snap.anexoNum.replace(/[^A-Z0-9Ñ]+/g, '_')}` : '';
    return `ACTA_REGISTRO_VESTIMENTAS_${snap.calidad}_${nombre}${anexoPart}.pdf`;
  }

  function printVestimentaOficio() {
    document.body.classList.add('printing-vestimenta');
    setTimeout(() => window.print(), 80);
  }

  async function buildVestimentaVectorPdfBlob(snap) {
    // 2 páginas Oficio Chileno: 216 x 330 mm (612 x 936 pt), margen izq 36mm (102 pt), der 15mm (42.5 pt)
    const pageW = 612;
    const pageH = 936;
    const marginL = 102;
    const marginR = 42.5;
    const contentW = pageW - marginL - marginR; // 467.5 pt
    const fs = 9.5;
    const lineH = 12.8;
    const words = getVestDynamicWords(snap.calidad);

    const mCanvas = document.createElement('canvas');
    const mCtx = mCanvas.getContext('2d');
    function measurePt(text, size, bold = false) {
      mCtx.font = `${bold ? 'bold ' : ''}${size}px Arial, Helvetica, sans-serif`;
      return mCtx.measureText(text || '').width;
    }

    function wrapPt(text, maxW, size, bold = false) {
      const clean = sanitizeWinAnsi(text);
      if (!clean) return [''];
      const arr = clean.split(/\s+/).filter(Boolean);
      const out = [];
      let cur = arr[0] || '';
      for (let i = 1; i < arr.length; i++) {
        const cand = `${cur} ${arr[i]}`;
        if (measurePt(cand, size, bold) <= maxW) cur = cand;
        else {
          out.push(cur);
          cur = arr[i];
        }
      }
      if (cur) out.push(cur);
      return out;
    }

    // Preparar las 5 firmas JPEG
    const sigObjs = {};
    const p1Imgs = [];
    const p2Imgs = [];
    let nextImgId = 9; // 1:Catalog, 2:Pages, 3:Page1, 4:Page2, 5:F1, 6:F2, 7:Cont1, 8:Cont2
    for (const [k, pageNum] of [
      ['p1_func1', 1], ['p1_func2', 1],
      ['detenido', 2], ['p2_func1', 2], ['p2_func2', 2]
    ]) {
      if (snap.signatures[k]) {
        const jpeg = await buildSignatureJpegBytes(snap.signatures[k]);
        if (jpeg) {
          const obj = { ...jpeg, objId: nextImgId++, name: `/ImV${k}` };
          sigObjs[k] = obj;
          if (pageNum === 1) p1Imgs.push(obj);
          else p2Imgs.push(obj);
        }
      }
    }

    function drawBoxCheck(ops, x, baselineY, checked) {
      const sz = 11.5;
      ops.push({ type: 'rect', x, yTop: baselineY - sz + 2.2, w: sz, h: sz, lw: 0.9 });
      if (checked) {
        const xw = measurePt('X', 9, true);
        ops.push({ type: 'text', x: x + (sz - xw) / 2, y: baselineY - 0.5, size: 9, bold: true, text: 'X' });
      }
    }

    function drawLabeledLine(ops, x, y, label, val, endX, opts = {}) {
      let lx = x;
      if (label) {
        ops.push({ type: 'text', x: lx, y, size: fs, bold: Boolean(opts.boldLabel), text: label });
        lx += measurePt(label, fs, Boolean(opts.boldLabel)) + 5;
      }
      ops.push({ type: 'line', x1: lx, y1: y + 2, x2: endX, y2: y + 2, lw: 0.75 });
      if (val) {
        const vw = measurePt(val, fs, true);
        const tx = opts.center ? lx + Math.max(2, (endX - lx - vw) / 2) : lx + 3;
        ops.push({ type: 'text', x: tx, y, size: fs, bold: true, text: val });
      }
    }

    function drawSignSection(ops, startY, titleTxt, grado, nombre, sigKey) {
      const sx = marginL + 36;
      const sw = contentW - 36;
      const tw = measurePt(titleTxt, 9.2, true);
      ops.push({ type: 'text', x: sx, y: startY, size: 9.2, bold: true, text: titleTxt });
      ops.push({ type: 'line', x1: sx, y1: startY + 2, x2: sx + tw, y2: startY + 2, lw: 0.8 });

      const lineY = startY + 40;
      const c1W = sw * 0.27;
      const c2W = sw * 0.37;
      const c3W = sw * 0.32;
      const gap = sw * 0.02;
      const c1X = sx;
      const c2X = c1X + c1W + gap;
      const c3X = c2X + c2W + gap;

      // Grado
      ops.push({ type: 'line', x1: c1X, y1: lineY, x2: c1X + c1W, y2: lineY, lw: 0.75 });
      if (grado) {
        const gw = measurePt(grado, 8.8, true);
        ops.push({ type: 'text', x: c1X + Math.max(2, (c1W - gw) / 2), y: lineY - 3, size: 8.8, bold: true, text: grado });
      }
      const glw = measurePt('Grado', 9.2, false);
      ops.push({ type: 'text', x: c1X + (c1W - glw) / 2, y: lineY + 12, size: 9.2, bold: false, text: 'Grado' });

      // Nombre
      ops.push({ type: 'line', x1: c2X, y1: lineY, x2: c2X + c2W, y2: lineY, lw: 0.75 });
      if (nombre) {
        const nw = measurePt(nombre, 8.8, true);
        ops.push({ type: 'text', x: c2X + Math.max(2, (c2W - nw) / 2), y: lineY - 3, size: 8.8, bold: true, text: nombre });
      }
      const nlw = measurePt('Nombre', 9.2, false);
      ops.push({ type: 'text', x: c2X + (c2W - nlw) / 2, y: lineY + 12, size: 9.2, bold: false, text: 'Nombre' });

      // Firma
      ops.push({ type: 'line', x1: c3X, y1: lineY, x2: c3X + c3W, y2: lineY, lw: 0.75 });
      const im = sigObjs[sigKey];
      if (im) {
        const maxW = c3W - 8;
        const maxH = 34;
        const ratio = Math.min(maxW / im.width, maxH / im.height);
        const drawW = Number((im.width * ratio).toFixed(2));
        const drawH = Number((im.height * ratio).toFixed(2));
        const drawX = Number((c3X + (c3W - drawW) / 2).toFixed(2));
        const drawPdfY = Number((pageH - (lineY - 1)).toFixed(2));
        ops.push({ type: 'image', name: im.name, x: drawX, yPdf: drawPdfY, w: drawW, h: drawH });
      }
      const flw = measurePt('Firma', 9.2, false);
      ops.push({ type: 'text', x: c3X + (c3W - flw) / 2, y: lineY + 12, size: 9.2, bold: false, text: 'Firma' });

      return lineY + 28;
    }

    // ==================== PÁGINA 1 ====================
    const ops1 = [];
    let y = 46;

    const instTxt = 'POLICÍA DE INVESTIGACIONES DE CHILE';
    const instW = measurePt(instTxt, 10.2, true);
    const unitW = measurePt(snap.unidadHeader, 9.6, true);
    ops1.push({ type: 'text', x: marginL, y, size: 10.2, bold: true, text: instTxt });
    ops1.push({ type: 'text', x: marginL + (instW - unitW) / 2, y: y + 12.5, size: 9.6, bold: true, text: snap.unidadHeader });

    const anexoRight = pageW - marginR;
    const anexoLbl = 'ANEXO N° ';
    const anexoLblW = measurePt(anexoLbl, 9.8, true);
    const aNumW = 54;
    const aAnioW = 28;
    const aStartX = anexoRight - aAnioW - 6 - aNumW - anexoLblW;
    ops1.push({ type: 'text', x: aStartX, y, size: 9.8, bold: true, text: anexoLbl });
    ops1.push({ type: 'line', x1: aStartX + anexoLblW, y1: y + 2, x2: aStartX + anexoLblW + aNumW, y2: y + 2, lw: 0.75 });
    if (snap.anexoNum) {
      const w = measurePt(snap.anexoNum, 9.8, true);
      ops1.push({ type: 'text', x: aStartX + anexoLblW + Math.max(2, (aNumW - w) / 2), y, size: 9.8, bold: true, text: snap.anexoNum });
    }
    ops1.push({ type: 'text', x: aStartX + anexoLblW + aNumW + 2, y, size: 9.8, bold: true, text: `/${snap.anexoAnio}` });

    y += 38;
    const title1 = `ACTA DE REGISTRO DE VESTIMENTAS DE ${words.DETENIDOS}`;
    const t1W = measurePt(title1, 10.5, true);
    const t1X = marginL + (contentW - t1W) / 2;
    ops1.push({ type: 'text', x: t1X, y, size: 10.5, bold: true, text: title1 });
    ops1.push({ type: 'line', x1: t1X, y1: y + 2.2, x2: t1X + t1W, y2: y + 2.2, lw: 0.95 });
    y += 26;

    // I. Identificación
    const sec1Txt = `Identificación del ${words.Detenido}:`;
    ops1.push({ type: 'text', x: marginL, y, size: 10, bold: true, text: 'I.' });
    ops1.push({ type: 'text', x: marginL + 16, y, size: 10, bold: true, text: sec1Txt });
    ops1.push({ type: 'line', x1: marginL + 16, y1: y + 2, x2: marginL + 16 + measurePt(sec1Txt, 10, true), y2: y + 2, lw: 0.85 });
    y += 20;

    drawLabeledLine(ops1, marginL + 20, y, 'Nombre y Apellidos:', snap.nombre, marginL + 380);
    y += 18;
    drawLabeledLine(ops1, marginL + 20, y, 'RUN/Pasaporte:', snap.run, marginL + 380);
    y += 26;

    // II. Registro de vestimentas
    const sec2Txt = 'Registro de vestimentas:';
    ops1.push({ type: 'text', x: marginL, y, size: 10, bold: true, text: 'II.' });
    ops1.push({ type: 'text', x: marginL + 16, y, size: 10, bold: true, text: sec2Txt });
    ops1.push({ type: 'line', x1: marginL + 16, y1: y + 2, x2: marginL + 16 + measurePt(sec2Txt, 10, true), y2: y + 2, lw: 0.85 });
    y += 18;

    // a) En el Lugar de la Detención / Arresto
    ops1.push({ type: 'text', x: marginL + 16, y, size: 10, bold: true, text: 'a)' });
    ops1.push({ type: 'text', x: marginL + 32, y, size: 10, bold: true, text: words.lugar_detencion });
    ops1.push({ type: 'line', x1: marginL + 32, y1: y + 2, x2: marginL + 32 + measurePt(words.lugar_detencion, 10, true), y2: y + 2, lw: 0.85 });
    y += 18;

    drawLabeledLine(ops1, marginL + 38, y, 'Fecha:', snap.aFecha, marginL + 148, { center: true });
    y += 16;
    // Hora HH : MM
    const hLbl = 'Hora:';
    ops1.push({ type: 'text', x: marginL + 38, y, size: fs, bold: false, text: hLbl });
    const hx1 = marginL + 38 + measurePt(hLbl, fs, false) + 5;
    ops1.push({ type: 'line', x1: hx1, y1: y + 2, x2: hx1 + 24, y2: y + 2, lw: 0.75 });
    if (snap.aHoraH) ops1.push({ type: 'text', x: hx1 + 6, y, size: fs, bold: true, text: snap.aHoraH });
    ops1.push({ type: 'text', x: hx1 + 26, y, size: fs, bold: false, text: ':' });
    const hx2 = hx1 + 31;
    ops1.push({ type: 'line', x1: hx2, y1: y + 2, x2: hx2 + 24, y2: y + 2, lw: 0.75 });
    if (snap.aHoraM) ops1.push({ type: 'text', x: hx2 + 6, y, size: fs, bold: true, text: snap.aHoraM });
    y += 16;
    drawLabeledLine(ops1, marginL + 38, y, 'Ciudad y Lugar:', snap.aCiudadLugar, marginL + 320);
    y += 24;

    // Pregunta a1) y a2)
    function drawVestQuestion(ops, numStr, qText, checkKey, det1, det2, leftX, bodyX) {
      ops.push({ type: 'text', x: leftX, y, size: fs, bold: true, text: numStr });
      wrapPt(qText, pageW - marginR - bodyX, fs, true).forEach((ln) => {
        ops.push({ type: 'text', x: bodyX, y, size: fs, bold: true, text: ln });
        y += lineH;
      });
      y += 4;
      ops.push({ type: 'text', x: bodyX, y, size: fs, bold: false, text: 'Si' });
      drawBoxCheck(ops, bodyX + 16, y, snap.checks[checkKey] === 'si');
      ops.push({ type: 'text', x: bodyX + 120, y, size: fs, bold: false, text: 'No' });
      drawBoxCheck(ops, bodyX + 138, y, snap.checks[checkKey] === 'no');
      y += 18;
      drawLabeledLine(ops, bodyX, y, 'Detallar:', det1, pageW - marginR);
      y += 16;
      drawLabeledLine(ops, bodyX, y, '', det2, pageW - marginR);
      y += 20;
    }

    drawVestQuestion(
      ops1, 'a1)',
      `El ${words.detenido} declara que porta armas de fuego, cortopunzante o cualquier otro elemento que pueda causar lesiones o que pudieran constituir evidencia?`,
      'a1', snap.a1Det1, snap.a1Det2, marginL + 36, marginL + 60
    );

    drawVestQuestion(
      ops1, 'a2)',
      `El ${words.detenido} declara que ha ingerido o se ha introducido en su cuerpo elementos que puedan causar lesiones o que pudieran constituir evidencia.`,
      'a2', snap.a2Det1, snap.a2Det2, marginL + 36, marginL + 60
    );

    // a3)
    ops1.push({ type: 'text', x: marginL + 36, y, size: fs, bold: true, text: 'a3)' });
    ops1.push({ type: 'text', x: marginL + 60, y, size: fs, bold: true, text: 'Registro de vestimentas realizado por los Funcionarios Policiales:' });
    y += 18;
    drawLabeledLine(ops1, marginL + 60, y, 'Resultado del Registro:', snap.a3Resultado, pageW - marginR);
    y += 22;
    drawLabeledLine(ops1, marginL + 60, y, 'Observaciones:', snap.a3Obs, pageW - marginR);
    y += 14;
    const noteA3 = `(Agregar por ejemplo que esta acta se elaboró posteriormente, indicando fecha, hora y lugar o que el registro tuvo que ser realizado por un funcionario de un género distinto que el ${words.detenido})`;
    wrapPt(noteA3, pageW - marginR - (marginL + 60), 8.9, false).forEach((ln) => {
      ops1.push({ type: 'text', x: marginL + 60, y, size: 8.9, bold: false, text: ln });
      y += 11.5;
    });

    y = Math.max(y + 18, 710);
    y = drawSignSection(ops1, y, 'FUNCIONARIO POLICIAL QUE REALIZÓ EL REGISTRO:', snap.p1F1Grado, snap.p1F1Nombre, 'p1_func1');
    y += 14;
    drawSignSection(ops1, y, 'FUNCIONARIOS POLICIALES QUE PRESENCIAN LA DILIGENCIA:', snap.p1F2Grado, snap.p1F2Nombre, 'p1_func2');

    // ==================== PÁGINA 2 ====================
    const ops2 = [];
    y = 52;

    ops2.push({ type: 'text', x: marginL + 16, y, size: 10, bold: true, text: 'b)' });
    ops2.push({ type: 'text', x: marginL + 32, y, size: 10, bold: true, text: 'En la Unidad Policial:' });
    ops2.push({ type: 'line', x1: marginL + 32, y1: y + 2, x2: marginL + 32 + measurePt('En la Unidad Policial:', 10, true), y2: y + 2, lw: 0.85 });
    y += 20;

    ops2.push({ type: 'text', x: marginL + 36, y, size: 9.6, bold: true, text: `b1) Información proporcionada por el ${words.detenido}:` });
    y += 18;

    const b1Para =
      `En ${snap.b1Ciudad || 'SAN JAVIER'}, a ${snap.b1Dia || '__'} días del mes de ${snap.b1Mes || '________'} del año ${snap.b1Anio || '2026'}, ` +
      `siendo las ${snap.b1HoraH || '__'}:${snap.b1HoraM || '__'} horas, en dependencias de ${snap.b1Dependencias || 'BICRIM SAN JAVIER'} ` +
      `${words.persona_detenida} declara lo siguiente:`;
    wrapPt(b1Para, contentW - 36, fs, false).forEach((ln) => {
      ops2.push({ type: 'text', x: marginL + 36, y, size: fs, bold: false, text: ln });
      y += 14.5;
    });
    y += 8;

    drawVestQuestion(
      ops2, '-',
      '¿Porta usted armas de fuego, cortopunzante o cualquier otro elemento que pueda causar lesiones o que pudieran constituir evidencia?',
      'b1_1', snap.b1_1Det1, snap.b1_1Det2, marginL + 36, marginL + 52
    );

    drawVestQuestion(
      ops2, '-',
      '¿Ha ingerido o se ha introducido en su cuerpo elementos que puedan causar lesiones o que pudieran constituir evidencia?',
      'b1_2', snap.b1_2Det1, snap.b1_2Det2, marginL + 36, marginL + 52
    );

    // Observaciones b1
    const obsB1Lbl = 'Observaciones:';
    ops2.push({ type: 'text', x: marginL + 36, y, size: fs, bold: true, text: obsB1Lbl });
    ops2.push({ type: 'line', x1: marginL + 36, y1: y + 2, x2: marginL + 36 + measurePt(obsB1Lbl, fs, true), y2: y + 2, lw: 0.8 });
    ops2.push({ type: 'text', x: marginL + 36 + measurePt(obsB1Lbl, fs, true) + 4, y, size: 9.1, bold: false, text: `(consignar por ejemplo: "El ${words.detenido} se niega a firmar esta acta")` });
    y += 18;
    drawLabeledLine(ops2, marginL + 36, y, '', snap.b1Obs, pageW - marginR);
    y += 46;

    // Firma centrada del detenido / arrestado
    const detLineW = 155;
    const detLineX = marginL + (contentW - detLineW) / 2;
    const detIm = sigObjs.detenido;
    if (detIm) {
      const maxW = detLineW - 10;
      const maxH = 38;
      const ratio = Math.min(maxW / detIm.width, maxH / detIm.height);
      const drawW = Number((detIm.width * ratio).toFixed(2));
      const drawH = Number((detIm.height * ratio).toFixed(2));
      const drawX = Number((detLineX + (detLineW - drawW) / 2).toFixed(2));
      const drawPdfY = Number((pageH - (y - 1)).toFixed(2));
      ops2.push({ type: 'image', name: detIm.name, x: drawX, yPdf: drawPdfY, w: drawW, h: drawH });
    }
    ops2.push({ type: 'line', x1: detLineX, y1: y, x2: detLineX + detLineW, y2: y, lw: 0.8 });
    const detCap = `Firma del ${words.detenido}`;
    const detCapW = measurePt(detCap, 9.3, false);
    ops2.push({ type: 'text', x: detLineX + (detLineW - detCapW) / 2, y: y + 12.5, size: 9.3, bold: false, text: detCap });
    y += 32;

    // b2)
    ops2.push({ type: 'text', x: marginL + 36, y, size: 9.6, bold: true, text: 'b2) Registro de vestimentas realizado por los Funcionarios Policiales:' });
    y += 18;

    drawLabeledLine(ops2, marginL + 38, y, 'Fecha:', snap.b2Fecha, marginL + 148, { center: true });
    y += 16;
    ops2.push({ type: 'text', x: marginL + 38, y, size: fs, bold: false, text: 'Hora:' });
    const bhx1 = marginL + 38 + measurePt('Hora:', fs, false) + 5;
    ops2.push({ type: 'line', x1: bhx1, y1: y + 2, x2: bhx1 + 24, y2: y + 2, lw: 0.75 });
    if (snap.b2HoraH) ops2.push({ type: 'text', x: bhx1 + 6, y, size: fs, bold: true, text: snap.b2HoraH });
    ops2.push({ type: 'text', x: bhx1 + 26, y, size: fs, bold: false, text: ':' });
    const bhx2 = bhx1 + 31;
    ops2.push({ type: 'line', x1: bhx2, y1: y + 2, x2: bhx2 + 24, y2: y + 2, lw: 0.75 });
    if (snap.b2HoraM) ops2.push({ type: 'text', x: bhx2 + 6, y, size: fs, bold: true, text: snap.b2HoraM });
    y += 16;
    drawLabeledLine(ops2, marginL + 38, y, 'Ciudad y Lugar:', snap.b2CiudadLugar, marginL + 320);
    y += 20;

    // Tipo de registro realizado
    const trLbl = 'Tipo de registro realizado:';
    ops2.push({ type: 'text', x: marginL + 36, y, size: fs, bold: true, text: trLbl });
    const tx1 = marginL + 36 + measurePt(trLbl, fs, true) + 12;
    drawBoxCheck(ops2, tx1, y, snap.checks.b2_tipo === 'superficial');
    ops2.push({ type: 'text', x: tx1 + 16, y, size: fs, bold: false, text: 'Superficial' });
    const tx2 = tx1 + 86;
    drawBoxCheck(ops2, tx2, y, snap.checks.b2_tipo === 'detallado');
    ops2.push({ type: 'text', x: tx2 + 16, y, size: fs, bold: false, text: 'Detallado' });
    y += 22;

    // Resultado del registro b2
    ops2.push({ type: 'text', x: marginL + 36, y, size: fs, bold: true, text: 'Resultado del registro (detallar los elementos encontrados)' });
    y += 18;
    drawLabeledLine(ops2, marginL + 36, y, '', snap.b2Res1, pageW - marginR);
    y += 18;
    drawLabeledLine(ops2, marginL + 36, y, '', snap.b2Res2, pageW - marginR);
    y += 22;

    // Observaciones b2
    ops2.push({ type: 'text', x: marginL + 36, y, size: fs, bold: true, text: 'Observaciones:' });
    ops2.push({ type: 'line', x1: marginL + 36, y1: y + 2, x2: marginL + 36 + measurePt('Observaciones:', fs, true), y2: y + 2, lw: 0.8 });
    y += 18;
    drawLabeledLine(ops2, marginL + 36, y, '', snap.b2Obs, pageW - marginR);

    y = Math.max(y + 22, 710);
    y = drawSignSection(ops2, y, 'FUNCIONARIO POLICIAL QUE REALIZÓ EL REGISTRO:', snap.p2F1Grado, snap.p2F1Nombre, 'p2_func1');
    y += 14;
    drawSignSection(ops2, y, 'FUNCIONARIOS POLICIALES QUE PRESENCIAN LA DILIGENCIA:', snap.p2F2Grado, snap.p2F2Nombre, 'p2_func2');

    // Helper para compilar ops -> bytes stream PDF
    const asciiEnc = new TextEncoder();
    function compileOpsToBytes(ops) {
      const chunks = [asciiEnc.encode('0 0 0 rg 0 0 0 RG\n')];
      ops.forEach((op) => {
        if (op.type === 'image') {
          chunks.push(asciiEnc.encode(`q\n${op.w} 0 0 ${op.h} ${op.x} ${op.yPdf} cm\n${op.name} Do\nQ\n`));
        } else if (op.type === 'line') {
          const py1 = (pageH - op.y1).toFixed(2);
          const py2 = (pageH - op.y2).toFixed(2);
          chunks.push(asciiEnc.encode(`${op.lw} w ${op.x1.toFixed(2)} ${py1} m ${op.x2.toFixed(2)} ${py2} l S\n`));
        } else if (op.type === 'rect') {
          const pyBottom = (pageH - (op.yTop + op.h)).toFixed(2);
          chunks.push(asciiEnc.encode(`${op.lw} w ${op.x.toFixed(2)} ${pyBottom} ${op.w.toFixed(2)} ${op.h.toFixed(2)} re S\n`));
        } else if (op.type === 'text') {
          const py = (pageH - op.y).toFixed(2);
          const fontRef = op.bold ? '/F2' : '/F1';
          chunks.push(asciiEnc.encode(`BT ${fontRef} ${op.size} Tf 1 0 0 1 ${op.x.toFixed(2)} ${py} Tm `));
          chunks.push(encodeWinAnsiPdfLiteral(op.text));
          chunks.push(asciiEnc.encode(' Tj ET\n'));
        }
      });
      let len = 0;
      chunks.forEach((c) => { len += c.length; });
      const out = new Uint8Array(len);
      let p = 0;
      chunks.forEach((c) => { out.set(c, p); p += c.length; });
      return out;
    }

    const content1Bytes = compileOpsToBytes(ops1);
    const content2Bytes = compileOpsToBytes(ops2);

    // Ensamblar PDF 1.4 de 2 páginas
    const pdfChunks = [];
    let byteOffset = 0;
    function pushBytes(u8) { pdfChunks.push(u8); byteOffset += u8.length; }
    function pushStr(s) { pushBytes(asciiEnc.encode(s)); }

    const allImgObjs = [...p1Imgs, ...p2Imgs];
    const totalObjs = 8 + allImgObjs.length;
    const offsets = [0];

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    offsets[1] = byteOffset;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    offsets[2] = byteOffset;
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>\nendobj\n');

    const xobj1Str = p1Imgs.length
      ? ` /XObject << ${p1Imgs.map((im) => `${im.name} ${im.objId} 0 R`).join(' ')} >>`
      : '';
    offsets[3] = byteOffset;
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
      `/Resources << /Font << /F1 5 0 R /F2 6 0 R >>${xobj1Str} >> /Contents 7 0 R >>\nendobj\n`
    );

    const xobj2Str = p2Imgs.length
      ? ` /XObject << ${p2Imgs.map((im) => `${im.name} ${im.objId} 0 R`).join(' ')} >>`
      : '';
    offsets[4] = byteOffset;
    pushStr(
      `4 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
      `/Resources << /Font << /F1 5 0 R /F2 6 0 R >>${xobj2Str} >> /Contents 8 0 R >>\nendobj\n`
    );

    offsets[5] = byteOffset;
    pushStr('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[6] = byteOffset;
    pushStr('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[7] = byteOffset;
    pushStr(`7 0 obj\n<< /Length ${content1Bytes.length} >>\nstream\n`);
    pushBytes(content1Bytes);
    pushStr('endstream\nendobj\n');

    offsets[8] = byteOffset;
    pushStr(`8 0 obj\n<< /Length ${content2Bytes.length} >>\nstream\n`);
    pushBytes(content2Bytes);
    pushStr('endstream\nendobj\n');

    allImgObjs.forEach((im) => {
      offsets[im.objId] = byteOffset;
      pushStr(
        `${im.objId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.width} /Height ${im.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`
      );
      pushBytes(im.bytes);
      pushStr('\nendstream\nendobj\n');
    });

    const xrefOffset = byteOffset;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

    return new Blob(pdfChunks, { type: 'application/pdf' });
  }

  async function downloadVestimentaPdf() {
    try {
      showToast('Generando PDF Registro de Vestimentas (2 págs)...');
      const snap = getVestimentaSnapshot();
      const blob = await buildVestimentaVectorPdfBlob(snap);
      downloadBlob(blob, buildVestimentaPdfFilename(snap));
      showToast('PDF Registro de Vestimentas descargado');
    } catch (_) {
      showToast('Error al generar el PDF de Vestimentas');
    }
  }

  async function shareVestimentaPdf() {
    try {
      showToast('Generando PDF Registro de Vestimentas (2 págs)...');
      const snap = getVestimentaSnapshot();
      const blob = await buildVestimentaVectorPdfBlob(snap);
      const filename = buildVestimentaPdfFilename(snap);
      const file = new File([blob], filename, { type: 'application/pdf' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `ACTA REGISTRO DE VESTIMENTAS - BICRIM SAN JAVIER`,
          text: `ACTA DE REGISTRO DE VESTIMENTAS: ${snap.nombre || 'DOCUMENTO OFICIAL'}`,
          files: [file]
        });
        showToast('PDF Registro de Vestimentas enviado');
      } else {
        downloadBlob(blob, filename);
        showToast('PDF descargado. Adjúntalo para enviar.', 3600);
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showToast('Error al compartir el PDF de Vestimentas');
    }
  }

  // ==================== ACTA VIRTUAL INTIMACIÓN DE LA DETENCIÓN (SOLO HOJA OFICIAL) ====================
  const btnOpenActaIntimacion = document.getElementById('btnOpenActaIntimacion');
  const intimacionOverlay = document.getElementById('intimacionOverlay');
  const intimPageScaler = document.getElementById('intimPageScaler');
  const intimWordPage = document.getElementById('intimWordPage');
  const btnIntimClose = document.getElementById('btnIntimClose');
  const btnIntimSendPdf = document.getElementById('btnIntimSendPdf');
  const btnIntimDownloadPdf = document.getElementById('btnIntimDownloadPdf');
  const btnIntimPrint = document.getElementById('btnIntimPrint');

  const intimEl = {
    unidadHeader: document.getElementById('intimUnidadHeader'),
    anexo: document.getElementById('intimAnexo'),
    ciudad: document.getElementById('intimCiudad'),
    dia: document.getElementById('intimDia'),
    mes: document.getElementById('intimMes'),
    anio: document.getElementById('intimAnio'),
    hora: document.getElementById('intimHora'),
    min: document.getElementById('intimMin'),
    depSelect: document.getElementById('intimDepSelect'),
    depCustom: document.getElementById('intimDepCustom'),
    btnDepBack: document.getElementById('btnIntimDepBack'),
    nombre: document.getElementById('intimNombre'),
    run: document.getElementById('intimRun'),
    formaSelect: document.getElementById('intimFormaSelect'),
    formaCustom: document.getElementById('intimFormaCustom'),
    btnFormaBack: document.getElementById('btnIntimFormaBack'),
    tribunal: document.getElementById('intimTribunal'),
    juez: document.getElementById('intimJuez'),
    fechaOrden: document.getElementById('intimFechaOrden'),
    ruc: document.getElementById('intimRuc'),
    delito: document.getElementById('intimDelito'),
    calidadOrden: document.getElementById('intimCalidadOrden'),
    rebeldia: document.getElementById('intimRebeldia'),
    aEfectoDe: document.getElementById('intimAEfectoDe'),
    conducirseA: document.getElementById('intimConducirseA'),
    detenidoFirmaDatos: document.getElementById('intimDetenidoFirmaDatos'),
    observaciones: document.getElementById('intimObservaciones'),
    oficialGrado: document.getElementById('intimOficialGrado'),
    oficialNombre: document.getElementById('intimOficialNombre'),
    func1Grado: document.getElementById('intimFunc1Grado'),
    func1Nombre: document.getElementById('intimFunc1Nombre')
  };

  const intimState = {
    depMode: 'select',
    formaMode: 'select',
    detenidoFirmaCustom: false
  };

  function setIntimDepState(mode, val, { focusCustom = false } = {}) {
    const clean = cleanVal(val);
    intimState.depMode = mode === 'otro' ? 'otro' : 'select';
    if (!intimEl.depSelect || !intimEl.depCustom || !intimEl.btnDepBack) return;

    if (intimState.depMode === 'otro') {
      intimEl.depSelect.classList.add('hidden');
      intimEl.depCustom.classList.remove('hidden');
      intimEl.btnDepBack.classList.remove('hidden');
      intimEl.depCustom.textContent = clean;
      intimEl.depCustom.classList.toggle('is-long', clean.length > 34);
      if (focusCustom) intimEl.depCustom.focus();
    } else {
      intimEl.depSelect.classList.remove('hidden');
      intimEl.depCustom.classList.add('hidden');
      intimEl.btnDepBack.classList.add('hidden');
      let opt = '';
      if (clean === 'DOMICILIO PARTICULAR') opt = 'DOMICILIO PARTICULAR';
      else if (clean === 'UNIDAD POLICIAL') opt = 'UNIDAD POLICIAL';
      intimEl.depSelect.value = opt;
      intimEl.depCustom.textContent = opt;
      intimEl.depCustom.classList.remove('is-long');
    }
  }

  function applyIntimDepValue(raw) {
    const clean = cleanVal(raw);
    if (!clean) {
      setIntimDepState('select', '');
      return;
    }
    if (clean === 'DOMICILIO PARTICULAR' || clean === 'UNIDAD POLICIAL') {
      setIntimDepState('select', clean);
    } else {
      setIntimDepState('otro', clean);
    }
  }

  function setIntimFormaState(mode, val, { focusCustom = false } = {}) {
    const clean = cleanVal(val);
    intimState.formaMode = mode === 'otro' ? 'otro' : 'select';
    if (!intimEl.formaSelect || !intimEl.formaCustom || !intimEl.btnFormaBack) return;

    if (intimState.formaMode === 'otro') {
      intimEl.formaSelect.classList.add('hidden');
      intimEl.formaCustom.classList.remove('hidden');
      intimEl.btnFormaBack.classList.remove('hidden');
      intimEl.formaCustom.textContent = clean;
      if (focusCustom) intimEl.formaCustom.focus();
    } else {
      intimEl.formaSelect.classList.remove('hidden');
      intimEl.formaCustom.classList.add('hidden');
      intimEl.btnFormaBack.classList.add('hidden');
      let opt = '';
      if (clean === 'VERBAL') opt = 'VERBAL';
      else if (clean === 'ESCRITA') opt = 'ESCRITA';
      intimEl.formaSelect.value = opt;
      intimEl.formaCustom.textContent = opt;
    }
  }

  function syncIntimDetenidoFirmaSubinfo() {
    if (intimState.detenidoFirmaCustom || !intimEl.detenidoFirmaDatos) return;
    const nombre = cleanVal(intimEl.nombre?.textContent);
    const run = cleanVal(intimEl.run?.textContent);
    let txt = '';
    if (nombre && run) txt = `${nombre} — C.I. ${run}`;
    else if (nombre) txt = nombre;
    else if (run) txt = `C.I. ${run}`;
    intimEl.detenidoFirmaDatos.textContent = txt;
  }

  function fitIntimPageToScreen() {
    if (!intimacionOverlay || intimacionOverlay.classList.contains('hidden') || !intimWordPage || !intimPageScaler) return;
    const area = intimacionOverlay.querySelector('.acta-scroll-area');
    if (!area) return;
    intimPageScaler.style.transform = '';
    intimPageScaler.style.height = '';
    const pageW = intimWordPage.offsetWidth || 816;
    const pageH = intimWordPage.offsetHeight || 1247;
    const availW = Math.max(280, area.clientWidth - 20);
    const scale = Math.min(1, availW / pageW);
    if (scale < 0.995) {
      intimPageScaler.style.transform = `scale(${scale.toFixed(4)})`;
      intimPageScaler.style.height = `${Math.ceil(pageH * scale)}px`;
    }
  }

  function populateIntimacionFromGuia(d) {
    const tipo = getTipoIngreso(d);
    actaState.calidad = tipo;
    syncAnexosByTipo(tipo);

    const now = new Date();
    const dia = d.fechaDia ? pad2(d.fechaDia) : pad2(now.getDate());
    const mesRaw = cleanVal(d.fechaMes) || MONTHS_ES[now.getMonth()];
    const mesCap = mesRaw.charAt(0).toLocaleUpperCase('es-CL') + mesRaw.slice(1).toLocaleLowerCase('es-CL');
    const anio = cleanVal(d.fechaAnio) || String(now.getFullYear());
    const hh = d.horaHH ? pad2(d.horaHH) : pad2(now.getHours());
    const mm = d.horaMM ? pad2(d.horaMM) : pad2(now.getMinutes());

    if (intimEl.ciudad) {
      const com = cleanVal(d.comuna);
      intimEl.ciudad.textContent = com ? aTituloEspanol(com) : 'San Javier';
    }
    if (intimEl.dia) intimEl.dia.textContent = dia;
    if (intimEl.mes) intimEl.mes.textContent = mesCap;
    if (intimEl.anio) intimEl.anio.textContent = anio;
    if (intimEl.hora) intimEl.hora.textContent = hh;
    if (intimEl.min) intimEl.min.textContent = mm;

    // Lugar de detención / Dependencias desde la Guía
    const lugarDet = cleanVal(d.lugarDetencion);
    if (lugarDet) {
      applyIntimDepValue(lugarDet);
    }

    if (intimEl.nombre) intimEl.nombre.textContent = cleanVal(d.nombresApellidos);
    if (intimEl.run) intimEl.run.textContent = formatRutValue(d.cedulaIdentidad);

    // Antecedentes de la Orden de Detención extraídos desde la Guía
    if (intimEl.tribunal) intimEl.tribunal.textContent = cleanVal(d.tribunal);
    if (intimEl.fechaOrden) intimEl.fechaOrden.textContent = formatFechaOrdenCorta(d.fechaOrden);
    if (intimEl.ruc) intimEl.ruc.textContent = cleanVal(d.ruc);
    if (intimEl.delito) intimEl.delito.textContent = cleanVal(d.detenidoPor);

    intimState.detenidoFirmaCustom = false;
    syncIntimDetenidoFirmaSubinfo();
    renderActaSignatures();
  }

  function openActaIntimacion(customData = null, { skipAutoHistory = false } = {}) {
    const data = customData || getFormData();
    if (!skipAutoHistory && hasMeaningfulData(data)) {
      saveCurrentToHistory({ silent: true });
    }
    populateIntimacionFromGuia(data);

    closeModal(actasMenuModal);
    closeModal(historyModal);
    closeModal(shareModal);
    closeModal(previewModal);

    intimacionOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(fitIntimPageToScreen);
  }

  function closeActaIntimacion() {
    intimacionOverlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function initIntimacionInteractions() {
    if (!intimacionOverlay) return;

    btnOpenActaIntimacion?.addEventListener('click', () => {
      closeModal(actasMenuModal);
      openActaIntimacion(pendingActaSource.data, { skipAutoHistory: pendingActaSource.skipAutoHistory });
    });

    btnIntimClose?.addEventListener('click', closeActaIntimacion);
    btnIntimPrint?.addEventListener('click', printIntimacionOficio);
    btnIntimDownloadPdf?.addEventListener('click', downloadIntimacionPdf);
    btnIntimSendPdf?.addEventListener('click', shareIntimacionPdf);

    // Lista desplegable Dependencias / Lugar
    intimEl.depSelect?.addEventListener('change', () => {
      if (intimEl.depSelect.value === '__OTRO__') {
        const prev = cleanVal(intimEl.depCustom?.textContent);
        const keep = prev && prev !== 'DOMICILIO PARTICULAR' && prev !== 'UNIDAD POLICIAL' ? prev : '';
        setIntimDepState('otro', keep, { focusCustom: true });
      } else {
        setIntimDepState('select', intimEl.depSelect.value);
      }
    });
    intimEl.btnDepBack?.addEventListener('click', () => {
      const cur = cleanVal(intimEl.depCustom?.textContent);
      const preset = (cur === 'DOMICILIO PARTICULAR' || cur === 'UNIDAD POLICIAL') ? cur : '';
      setIntimDepState('select', preset);
      intimEl.depSelect?.focus();
    });
    intimEl.depCustom?.addEventListener('input', () => {
      const txt = cleanVal(intimEl.depCustom.textContent);
      intimEl.depCustom.classList.toggle('is-long', txt.length > 34);
    });

    // Lista desplegable Forma (Verbal / Escrita / Otro)
    intimEl.formaSelect?.addEventListener('change', () => {
      if (intimEl.formaSelect.value === '__OTRO__') {
        const prev = cleanVal(intimEl.formaCustom?.textContent);
        const keep = prev && prev !== 'VERBAL' && prev !== 'ESCRITA' ? prev : '';
        setIntimFormaState('otro', keep, { focusCustom: true });
      } else {
        setIntimFormaState('select', intimEl.formaSelect.value);
      }
    });
    intimEl.btnFormaBack?.addEventListener('click', () => {
      const cur = cleanVal(intimEl.formaCustom?.textContent);
      const preset = (cur === 'VERBAL' || cur === 'ESCRITA') ? cur : '';
      setIntimFormaState('select', preset);
      intimEl.formaSelect?.focus();
    });

    // Sincronizar firma subtítulo cuando se edita nombre o run
    [intimEl.nombre, intimEl.run].forEach((el) => {
      el?.addEventListener('input', syncIntimDetenidoFirmaSubinfo);
    });
    intimEl.detenidoFirmaDatos?.addEventListener('input', () => {
      intimState.detenidoFirmaCustom = true;
    });

    // Edición inline en MAYÚSCULAS (respetando mes, ciudad, unidad y campos numéricos de hora)
    intimacionOverlay.querySelectorAll('.acta-editable').forEach((el) => {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && el.id !== 'intimObservaciones') {
          e.preventDefault();
          el.blur();
        }
      });
      el.addEventListener('blur', () => {
        if (el.id === 'intimUnidadHeader' || el.id === 'intimCiudad') return;
        if (el.id === 'intimHora' || el.id === 'intimMin') {
          const digits = (el.textContent || '').replace(/\D/g, '').slice(0, 2);
          if (!digits) {
            el.textContent = '';
            return;
          }
          const max = el.id === 'intimHora' ? 23 : 59;
          el.textContent = pad2(Math.min(max, parseInt(digits, 10) || 0));
          return;
        }
        if (el.id === 'intimMes') {
          const raw = cleanVal(el.textContent);
          el.textContent = raw ? raw.charAt(0).toLocaleUpperCase('es-CL') + raw.slice(1).toLocaleLowerCase('es-CL') : '';
        } else if (el.id === 'intimRun') {
          el.textContent = formatRutValue(el.textContent);
          syncIntimDetenidoFirmaSubinfo();
        } else {
          el.textContent = cleanVal(el.textContent);
          if (el.id === 'intimNombre') syncIntimDetenidoFirmaSubinfo();
        }
      });
    });

    window.addEventListener('resize', fitIntimPageToScreen);
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('printing-intimacion');
      fitIntimPageToScreen();
    });
  }

  function getIntimacionSnapshot() {
    const val = (el) => cleanVal(el?.textContent);
    const raw = (el) => (el?.textContent || '').trim();
    const depVal = intimState.depMode === 'otro'
      ? val(intimEl.depCustom)
      : cleanVal(intimEl.depSelect?.value);
    const formaVal = intimState.formaMode === 'otro'
      ? val(intimEl.formaCustom)
      : cleanVal(intimEl.formaSelect?.value);

    return {
      unidadHeader: raw(intimEl.unidadHeader) || 'Brigada Investigación Criminal San Javier',
      anexo: val(intimEl.anexo),
      ciudad: raw(intimEl.ciudad) || 'San Javier',
      dia: val(intimEl.dia),
      mes: raw(intimEl.mes),
      anio: val(intimEl.anio),
      hora: val(intimEl.hora),
      min: val(intimEl.min),
      dependencias: depVal,
      nombre: val(intimEl.nombre),
      run: val(intimEl.run),
      forma: formaVal,
      tribunal: val(intimEl.tribunal),
      juez: val(intimEl.juez),
      fechaOrden: val(intimEl.fechaOrden),
      ruc: val(intimEl.ruc),
      delito: val(intimEl.delito),
      calidadOrden: val(intimEl.calidadOrden),
      rebeldia: val(intimEl.rebeldia),
      aEfectoDe: val(intimEl.aEfectoDe),
      conducirseA: val(intimEl.conducirseA),
      detenidoFirmaDatos: val(intimEl.detenidoFirmaDatos),
      observaciones: val(intimEl.observaciones),
      oficialGrado: val(intimEl.oficialGrado),
      oficialNombre: val(intimEl.oficialNombre),
      func1Grado: val(intimEl.func1Grado),
      func1Nombre: val(intimEl.func1Nombre),
      signatures: {
        detenido: actaState.signatures.intim_detenido,
        oficial: actaState.signatures.intim_oficial,
        func1: actaState.signatures.intim_func1
      }
    };
  }

  function buildIntimacionPdfFilename(snap) {
    const nombre = (snap.nombre || 'SIN_NOMBRE')
      .replace(/[^A-Z0-9Ñ]+/g, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 36);
    const anexoPart = snap.anexo ? `_ANEXO_${snap.anexo.replace(/[^A-Z0-9Ñ]+/g, '_')}` : '';
    return `ACTA_INTIMACION_DETENCION_${nombre}${anexoPart}.pdf`;
  }

  function printIntimacionOficio() {
    document.body.classList.add('printing-intimacion');
    setTimeout(() => window.print(), 80);
  }

  async function buildIntimacionVectorPdfBlob(snap) {
    // 1 página Oficio Chileno: 216 x 330 mm (612 x 936 pt), margen izq 36mm (102 pt), der 20mm (56 pt)
    const pageW = 612;
    const pageH = 936;
    const marginL = 102;
    const marginR = 52;
    const contentW = pageW - marginL - marginR; // 458 pt
    const fs = 10;

    const mCanvas = document.createElement('canvas');
    const mCtx = mCanvas.getContext('2d');
    function measurePt(text, size, bold = false) {
      mCtx.font = `${bold ? 'bold ' : ''}${size}px Arial, Helvetica, sans-serif`;
      return mCtx.measureText(text || '').width;
    }

    function wrapPt(text, maxW, size, bold = false) {
      const clean = sanitizeWinAnsi(text);
      if (!clean) return [''];
      const arr = clean.split(/\s+/).filter(Boolean);
      const out = [];
      let cur = arr[0] || '';
      for (let i = 1; i < arr.length; i++) {
        const cand = `${cur} ${arr[i]}`;
        if (measurePt(cand, size, bold) <= maxW) cur = cand;
        else {
          out.push(cur);
          cur = arr[i];
        }
      }
      out.push(cur);
      return out;
    }

    // Convertir firmas a JPEG
    const sigKeys = ['detenido', 'oficial', 'func1'];
    const sigObjs = {};
    const imgList = [];
    let nextImgIdx = 1;
    for (const k of sigKeys) {
      const url = snap.signatures[k];
      if (!url) continue;
      const jpeg = await buildSignatureJpegBytes(url);
      if (jpeg) {
        const im = { name: `/Im${nextImgIdx}`, objId: 6 + nextImgIdx, ...jpeg };
        sigObjs[k] = im;
        imgList.push(im);
        nextImgIdx++;
      }
    }

    const ops = [];
    let y = 46;

    // 1. Encabezado Institucional + ANEXO Nº
    const instTxt = 'POLICÍA DE INVESTIGACIONES DE CHILE';
    const unitTxt = sanitizeWinAnsi(snap.unidadHeader || getUnitTitle());
    const instW = measurePt(instTxt, 9.8, true);
    const unitW = measurePt(unitTxt, 9.2, false);
    const hdrW = Math.max(instW, unitW);
    ops.push({ type: 'text', x: marginL + (hdrW - instW) / 2, y, size: 9.8, bold: true, text: instTxt });
    ops.push({ type: 'text', x: marginL + (hdrW - unitW) / 2, y: y + 12.5, size: 9.2, bold: false, text: unitTxt });

    const anxLbl = 'ANEXO Nº';
    const anxLblW = measurePt(anxLbl, 9.8, true);
    const anxLineW = 54;
    const anxRight = pageW - marginR;
    const slashW = measurePt('/', 9.8, true);
    const anxLineX2 = anxRight - slashW - 2;
    const anxLineX1 = anxLineX2 - anxLineW;
    ops.push({ type: 'text', x: anxLineX1 - anxLblW - 4, y, size: 9.8, bold: true, text: anxLbl });
    ops.push({ type: 'line', x1: anxLineX1, y1: y + 2, x2: anxLineX2, y2: y + 2, lw: 0.75 });
    if (snap.anexo) {
      const aw = measurePt(snap.anexo, 9.8, false);
      ops.push({ type: 'text', x: anxLineX1 + (anxLineW - aw) / 2, y, size: 9.8, bold: false, text: snap.anexo });
    }
    ops.push({ type: 'text', x: anxRight - slashW, y, size: 9.8, bold: true, text: '/' });

    y += 42;

    // 2. Título centrado y subrayado
    const title = 'ACTA DE INTIMACIÓN DE LA ORDEN DE DETENCIÓN';
    const titleW = measurePt(title, 11.2, true);
    const titleX = marginL + (contentW - titleW) / 2;
    ops.push({ type: 'text', x: titleX, y, size: 11.2, bold: true, text: title });
    ops.push({ type: 'line', x1: titleX, y1: y + 2.5, x2: titleX + titleW, y2: y + 2.5, lw: 1 });
    y += 28;

    // 3. Párrafo principal justificado (flujo natural)
    const paraText =
      `En ${snap.ciudad || 'San Javier'}, a ${snap.dia || '___'} días del mes de ${snap.mes || '__________'} del año ${snap.anio || '2026'}, ` +
      `siendo las ${snap.hora || '__'}:${snap.min || '__'} horas, en dependencias de ${snap.dependencias || '________________________'} ` +
      `el detenido don(a) ${snap.nombre || '______________________________'}, C.I/Pasaporte Nº ${snap.run || '______________'}, ` +
      `expone que el funcionario policial que efectuó su detención le intimó la Orden de Detención en su contra de forma ` +
      `${snap.forma || '____________'} (verbal/escrita), conforme al siguiente detalle:`;
    wrapPt(paraText, contentW, fs, false).forEach((ln) => {
      ops.push({ type: 'text', x: marginL, y, size: fs, bold: false, text: ln });
      y += 15.5;
    });
    y += 14;

    // 4. ANTECEDENTES DE LA ORDEN DE DETENCIÓN
    ops.push({ type: 'text', x: marginL, y, size: 10, bold: true, text: 'ANTECEDENTES DE LA ORDEN DE DETENCIÓN:' });
    y += 18;

    const antRows = [
      { lbl: 'Tribunal', val: snap.tribunal, long: true },
      { lbl: 'Juez', val: snap.juez, long: true },
      { lbl: 'Fecha', val: snap.fechaOrden, long: false },
      { lbl: 'R.U.C.', val: snap.ruc, long: false },
      { lbl: 'Delito', val: snap.delito, long: true },
      { lbl: 'Calidad', val: snap.calidadOrden, long: false },
      { lbl: 'Rebeldía', val: snap.rebeldia, long: false },
      { lbl: 'A efecto de', val: snap.aEfectoDe, long: true },
      { lbl: 'Conducirse a', val: snap.conducirseA, long: true }
    ];

    const lblColW = 78;
    const colonX = marginL + lblColW;
    const valX = colonX + 12;

    antRows.forEach((row) => {
      ops.push({ type: 'text', x: marginL, y, size: fs, bold: false, text: row.lbl });
      ops.push({ type: 'text', x: colonX, y, size: fs, bold: false, text: ':' });
      const lineX2 = row.long ? (pageW - marginR) : Math.min(pageW - marginR, valX + 220);
      ops.push({ type: 'line', x1: valX, y1: y + 2.2, x2: lineX2, y2: y + 2.2, lw: 0.75 });
      if (row.val) {
        const maxW = lineX2 - valX - 6;
        const lines = wrapPt(row.val, maxW, 9.6, true);
        ops.push({ type: 'text', x: valX + 3, y, size: 9.6, bold: true, text: lines[0] });
        if (lines.length > 1) {
          y += 13;
          ops.push({ type: 'line', x1: valX, y1: y + 2.2, x2: lineX2, y2: y + 2.2, lw: 0.75 });
          ops.push({ type: 'text', x: valX + 3, y, size: 9.6, bold: true, text: lines.slice(1).join(' ') });
        }
      }
      y += 18;
    });

    // 5. Firma del Detenido (centrada)
    y += 42;
    const detLineW = 220;
    const detLineX = marginL + (contentW - detLineW) / 2;
    const detIm = sigObjs.detenido;
    if (detIm) {
      const maxW = detLineW - 14;
      const maxH = 40;
      const ratio = Math.min(maxW / detIm.width, maxH / detIm.height);
      const drawW = Number((detIm.width * ratio).toFixed(2));
      const drawH = Number((detIm.height * ratio).toFixed(2));
      const drawX = Number((detLineX + (detLineW - drawW) / 2).toFixed(2));
      const drawPdfY = Number((pageH - (y - 1)).toFixed(2));
      ops.push({ type: 'image', name: detIm.name, x: drawX, yPdf: drawPdfY, w: drawW, h: drawH });
    }
    ops.push({ type: 'line', x1: detLineX, y1: y, x2: detLineX + detLineW, y2: y, lw: 0.85 });
    const detCap = 'Nombre, C.I y Firma del Detenido';
    const detCapW = measurePt(detCap, 9.4, false);
    ops.push({ type: 'text', x: detLineX + (detLineW - detCapW) / 2, y: y + 12.5, size: 9.4, bold: false, text: detCap });
    if (snap.detenidoFirmaDatos) {
      const subW = measurePt(snap.detenidoFirmaDatos, 8.5, true);
      ops.push({ type: 'text', x: detLineX + (detLineW - subW) / 2, y: y + 23.5, size: 8.5, bold: true, text: snap.detenidoFirmaDatos });
    }
    y += 42;

    // 6. OBSERVACIONES (3 líneas)
    const obsLbl = 'OBSERVACIONES:';
    const obsLblW = measurePt(obsLbl, 10, true);
    ops.push({ type: 'text', x: marginL, y, size: 10, bold: true, text: obsLbl });
    const obsFirstX = marginL + obsLblW + 6;
    const obsRight = pageW - marginR;
    ops.push({ type: 'line', x1: obsFirstX, y1: y + 2.2, x2: obsRight, y2: y + 2.2, lw: 0.75 });
    ops.push({ type: 'line', x1: marginL, y1: y + 20.2, x2: obsRight, y2: y + 20.2, lw: 0.75 });
    ops.push({ type: 'line', x1: marginL, y1: y + 38.2, x2: obsRight, y2: y + 38.2, lw: 0.75 });

    if (snap.observaciones) {
      // Distribuir texto en hasta 3 líneas (primera línea más corta por OBSERVACIONES:)
      const words = sanitizeWinAnsi(snap.observaciones).split(/\s+/).filter(Boolean);
      const line1Max = obsRight - obsFirstX - 4;
      const lineFullMax = contentW - 4;
      let l1 = '', l2 = '', l3 = '';
      let idx = 0;
      while (idx < words.length) {
        const cand = l1 ? `${l1} ${words[idx]}` : words[idx];
        if (measurePt(cand, 9.5, true) <= line1Max) { l1 = cand; idx++; } else break;
      }
      while (idx < words.length) {
        const cand = l2 ? `${l2} ${words[idx]}` : words[idx];
        if (measurePt(cand, 9.5, true) <= lineFullMax) { l2 = cand; idx++; } else break;
      }
      if (idx < words.length) {
        l3 = words.slice(idx).join(' ');
      }
      if (l1) ops.push({ type: 'text', x: obsFirstX + 2, y, size: 9.5, bold: true, text: l1 });
      if (l2) ops.push({ type: 'text', x: marginL + 2, y: y + 18, size: 9.5, bold: true, text: l2 });
      if (l3) ops.push({ type: 'text', x: marginL + 2, y: y + 36, size: 9.5, bold: true, text: l3 });
    }
    y += 58;

    // 7 & 8. Oficial Policial a Cargo + Funcionarios Participantes
    function drawIntimOfficerRow(heading, grado, nombre, sigKey) {
      ops.push({ type: 'text', x: marginL, y, size: 9.8, bold: true, text: heading });
      y += 44;
      const col1X = marginL;
      const col1W = contentW * 0.25;
      const col2X = col1X + col1W + 12;
      const col2W = contentW * 0.42;
      const col3X = col2X + col2W + 12;
      const col3W = pageW - marginR - col3X;

      ops.push({ type: 'line', x1: col1X, y1: y, x2: col1X + col1W, y2: y, lw: 0.75 });
      ops.push({ type: 'line', x1: col2X, y1: y, x2: col2X + col2W, y2: y, lw: 0.75 });
      ops.push({ type: 'line', x1: col3X, y1: y, x2: col3X + col3W, y2: y, lw: 0.75 });

      if (grado) {
        const gw = measurePt(grado, 9, true);
        ops.push({ type: 'text', x: col1X + Math.max(2, (col1W - gw) / 2), y: y - 4, size: 9, bold: true, text: grado });
      }
      if (nombre) {
        const nw = measurePt(nombre, 9, true);
        ops.push({ type: 'text', x: col2X + Math.max(2, (col2W - nw) / 2), y: y - 4, size: 9, bold: true, text: nombre });
      }
      const im = sigObjs[sigKey];
      if (im) {
        const maxW = col3W - 8;
        const maxH = 34;
        const ratio = Math.min(maxW / im.width, maxH / im.height);
        const drawW = Number((im.width * ratio).toFixed(2));
        const drawH = Number((im.height * ratio).toFixed(2));
        const drawX = Number((col3X + (col3W - drawW) / 2).toFixed(2));
        const drawPdfY = Number((pageH - (y - 1)).toFixed(2));
        ops.push({ type: 'image', name: im.name, x: drawX, yPdf: drawPdfY, w: drawW, h: drawH });
      }

      const l1w = measurePt('Grado', 9.2, false);
      const l2w = measurePt('Nombre', 9.2, false);
      const l3w = measurePt('Firma', 9.2, false);
      ops.push({ type: 'text', x: col1X + (col1W - l1w) / 2, y: y + 12, size: 9.2, bold: false, text: 'Grado' });
      ops.push({ type: 'text', x: col2X + (col2W - l2w) / 2, y: y + 12, size: 9.2, bold: false, text: 'Nombre' });
      ops.push({ type: 'text', x: col3X + (col3W - l3w) / 2, y: y + 12, size: 9.2, bold: false, text: 'Firma' });
      y += 30;
    }

    y = Math.max(y, 705);
    drawIntimOfficerRow('OFICIAL POLICIAL A CARGO DE LA INTIMACIÓN:', snap.oficialGrado, snap.oficialNombre, 'oficial');
    y += 14;
    drawIntimOfficerRow('FUNCIONARIOS QUE PARTICIPAN EN LA DILIGENCIA:', snap.func1Grado, snap.func1Nombre, 'func1');

    // Construir stream PDF 1.4
    const asciiEnc = new TextEncoder();
    const streamChunks = [];
    function pushS(s) { streamChunks.push(asciiEnc.encode(s)); }
    pushS('0 0 0 rg 0 0 0 RG\n');

    ops.forEach((op) => {
      if (op.type === 'image') {
        pushS(`q\n${op.w} 0 0 ${op.h} ${op.x} ${op.yPdf} cm\n${op.name} Do\nQ\n`);
      } else if (op.type === 'line') {
        const py1 = (pageH - op.y1).toFixed(2);
        const py2 = (pageH - op.y2).toFixed(2);
        pushS(`${op.lw} w ${op.x1.toFixed(2)} ${py1} m ${op.x2.toFixed(2)} ${py2} l S\n`);
      } else if (op.type === 'text') {
        const py = (pageH - op.y).toFixed(2);
        const fontName = op.bold ? '/F2' : '/F1';
        pushS(`BT ${fontName} ${op.size} Tf 1 0 0 1 ${op.x.toFixed(2)} ${py} Tm `);
        streamChunks.push(encodeWinAnsiPdfLiteral(op.text));
        pushS(' Tj ET\n');
      }
    });

    const totalLen = streamChunks.reduce((acc, c) => acc + c.length, 0);
    const contentBytes = new Uint8Array(totalLen);
    let pos = 0;
    streamChunks.forEach((c) => { contentBytes.set(c, pos); pos += c.length; });

    const totalObjs = 6 + imgList.length;
    const pdfChunks = [];
    const offsets = new Array(totalObjs + 1).fill(0);
    let byteOffset = 0;
    function pushBytes(b) { pdfChunks.push(b); byteOffset += b.length; }
    function pushStr(s) { pushBytes(asciiEnc.encode(s)); }

    pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2D, 0x31, 0x2E, 0x34, 0x0A, 0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    offsets[1] = byteOffset;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    offsets[2] = byteOffset;
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    const xobjStr = imgList.length
      ? ` /XObject << ${imgList.map((im) => `${im.name} ${im.objId} 0 R`).join(' ')} >>`
      : '';
    offsets[3] = byteOffset;
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
      `/Resources << /Font << /F1 4 0 R /F2 5 0 R >>${xobjStr} >> /Contents 6 0 R >>\nendobj\n`
    );

    offsets[4] = byteOffset;
    pushStr('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[5] = byteOffset;
    pushStr('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');

    offsets[6] = byteOffset;
    pushStr(`6 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('endstream\nendobj\n');

    imgList.forEach((im) => {
      offsets[im.objId] = byteOffset;
      pushStr(
        `${im.objId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.width} /Height ${im.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`
      );
      pushBytes(im.bytes);
      pushStr('\nendstream\nendobj\n');
    });

    const xrefOffset = byteOffset;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

    return new Blob(pdfChunks, { type: 'application/pdf' });
  }

  async function downloadIntimacionPdf() {
    try {
      showToast('Generando PDF Acta Intimación...');
      const snap = getIntimacionSnapshot();
      const blob = await buildIntimacionVectorPdfBlob(snap);
      downloadBlob(blob, buildIntimacionPdfFilename(snap));
      showToast('PDF Acta Intimación descargado');
    } catch (_) {
      showToast('Error al generar el PDF de Intimación');
    }
  }

  async function shareIntimacionPdf() {
    try {
      showToast('Generando PDF Acta Intimación...');
      const snap = getIntimacionSnapshot();
      const blob = await buildIntimacionVectorPdfBlob(snap);
      const filename = buildIntimacionPdfFilename(snap);
      const file = new File([blob], filename, { type: 'application/pdf' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'ACTA DE INTIMACIÓN DE LA ORDEN DE DETENCIÓN - BICRIM SAN JAVIER',
          text: `ACTA DE INTIMACIÓN DE LA ORDEN DE DETENCIÓN: ${snap.nombre || 'DOCUMENTO OFICIAL'}`,
          files: [file]
        });
        showToast('PDF Acta Intimación enviado');
      } else {
        downloadBlob(blob, filename);
        showToast('PDF descargado. Adjúntalo para enviar.', 3600);
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showToast('Error al compartir el PDF de Intimación');
    }
  }

  // Exponer puente compatible con ActaDerechosBridge
  window.ActaDerechosBridge = {
    publicarDatos: (datos) => {
      try {
        localStorage.setItem(ACTA_BRIDGE_STORAGE_KEY, JSON.stringify(datos));
      } catch (_) {}
      if (typeof BroadcastChannel !== 'undefined') {
        try {
          const bc = new BroadcastChannel(ACTA_BRIDGE_CHANNEL);
          bc.postMessage({ type: 'CARGAR_DATOS_DETENIDO', payload: datos });
          bc.close();
        } catch (_) {}
      }
    },
    abrirActa: (datos, rutaActa = ACTA_URL_PATH) => {
      window.ActaDerechosBridge.publicarDatos(datos);
      const params = new URLSearchParams();
      Object.entries(datos || {}).forEach(([k, v]) => {
        if (v !== undefined && v !== null && String(v).trim() !== '') {
          params.set(k, String(v).trim());
        }
      });
      const sep = rutaActa.includes('?') ? '&' : '?';
      const url = params.toString() ? `${rutaActa}${sep}${params.toString()}` : rutaActa;
      const win = window.open(url, '_blank');
      if (!win) window.location.href = url;
    }
  };

  function saveFormToStorage() {
    try {
      const data = getFormData();
      const entregaEspecies = entregaState.isHistoryPreview
        ? normalizeEspeciesList(entregaState.draftEspecies)
        : getEntregaEspecies();
      entregaState.draftEspecies = entregaEspecies;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeRecordId, data, entregaEspecies }));
      publishToActaBridge(data);
      updateSaveStatus('Guardado · MAYÚSCULAS');
    } catch (_) {}
  }

  function loadFormFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.data) {
          activeRecordId = parsed.activeRecordId || null;
          applyFormData(parsed.data);
          let esp = Array.isArray(parsed.entregaEspecies) ? parsed.entregaEspecies : null;
          if (!esp && activeRecordId) {
            const rec = getHistory().find((r) => r.id === activeRecordId);
            if (rec && Array.isArray(rec.entregaEspecies)) esp = rec.entregaEspecies;
          }
          entregaState.recordId = activeRecordId;
          applyEntregaEspecies(esp || [], { updateDraft: true });
        } else if (parsed) {
          applyFormData(parsed);
          applyEntregaEspecies([], { updateDraft: true });
        }
      }
    } catch (_) {}

    syncTipoIngresoUI();
    syncProntuarioUI(false);
    syncAsetecUI(false);
    syncAllSelectOtroUI();
    setCurrentDateTime(false);
  }

  // ==================== HISTORIAL DE GUÍAS GUARDADAS ====================
  function getHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function setHistory(list) {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(list));
      syncHistoryToActaBridge(list);
      updateHistoryBadge(list.length);
      return true;
    } catch (_) {
      showToast('Memoria llena: elimina guías antiguas del historial.', 3400);
      return false;
    }
  }

  function updateHistoryBadge(count) {
    const n = typeof count === 'number' ? count : getHistory().length;
    historyBadge.textContent = String(n);
    historyBadge.classList.toggle('hidden', n === 0);
  }

  function hasMeaningfulData(data) {
    const ignore = new Set(['tipoIngreso', 'sexoInforme', 'oficialGuardia', 'fechaDia', 'fechaMes', 'fechaAnio', 'horaHH', 'horaMM']);
    return FIELD_IDS.some((id) => !ignore.has(id) && cleanVal(data[id]) !== '');
  }

  function saveCurrentToHistory({ silent = false } = {}) {
    const data = getFormData();
    if (!hasMeaningfulData(data)) {
      if (!silent) showToast('Completa al menos un dato antes de guardar en el historial.');
      return null;
    }

    const list = getHistory();
    const nowIso = new Date().toISOString();
    const sig = getSignatureDataUrl();
    const tipo = getTipoIngreso(data);
    const title = buildHistoryTitle(data);
    const entregaEspecies = entregaState.isHistoryPreview
      ? normalizeEspeciesList(entregaState.draftEspecies)
      : getEntregaEspecies();
    entregaState.draftEspecies = entregaEspecies;

    let record = null;
    if (activeRecordId) {
      const idx = list.findIndex((item) => item.id === activeRecordId);
      if (idx !== -1) {
        record = {
          ...list[idx],
          updatedAt: nowIso,
          tipoIngreso: tipo,
          title,
          data,
          signature: sig,
          entregaEspecies
        };
        list.splice(idx, 1);
        list.unshift(record);
      }
    }

    if (!record) {
      record = {
        id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        savedAt: nowIso,
        updatedAt: nowIso,
        tipoIngreso: tipo,
        title,
        data,
        signature: sig,
        entregaEspecies
      };
      activeRecordId = record.id;
      list.unshift(record);
    }

    if (setHistory(list)) {
      saveFormToStorage();
      if (!silent) showToast(`Guardada: ${title}`, 3200);
      return record;
    }
    return null;
  }

  function formatDateTimeShort(iso) {
    try {
      const dt = new Date(iso);
      return `${pad2(dt.getDate())}/${pad2(dt.getMonth() + 1)}/${dt.getFullYear()} ${pad2(dt.getHours())}:${pad2(dt.getMinutes())}`;
    } catch (_) {
      return '';
    }
  }

  function renderHistoryList() {
    const list = getHistory();
    const q = cleanVal(historySearch.value);

    const filtered = q
      ? list.filter((item) => {
          const d = item.data || {};
          const haystack = [
            item.title,
            item.tipoIngreso,
            d.nombresApellidos,
            d.cedulaIdentidad,
            d.infopol,
            d.remisoria,
            d.ruc,
            d.rit,
            d.tribunal,
            d.detenidoPor,
            d.oficialGuardia
          ].map(cleanVal).join(' ');
          return haystack.includes(q);
        })
      : list;

    if (filtered.length === 0) {
      historyList.innerHTML = `
        <div class="history-empty">
          ${list.length === 0
            ? 'Aún no hay guías guardadas.<br/>Se guardan automáticamente al enviar o presionando el botón Guardar.'
            : 'No se encontraron guías que coincidan con la búsqueda.'}
        </div>
      `;
      return;
    }

    historyList.innerHTML = filtered.map((item) => {
      const d = item.data || {};
      const tipo = getTipoIngreso(d);
      const pillClass = tipo === 'ARRESTADO' ? 'arrestado' : 'detenido';
      const titleText = escapeHtml(cleanVal(item.title) || buildHistoryTitle(d));
      const infopol = escapeHtml(cleanVal(d.infopol) || 'S/N');
      const fechaDoc = [d.fechaDia, d.fechaMes, d.fechaAnio].filter(Boolean).join(' ') || formatDateTimeShort(item.updatedAt || item.savedAt);
      const isActive = item.id === activeRecordId;

      return `
        <article class="history-card ${isActive ? 'is-active' : ''}" data-id="${escapeHtml(item.id)}">
          <div class="history-card-top">
            <div class="history-name">${titleText}</div>
            <span class="type-pill ${pillClass}">${escapeHtml(tipo)}</span>
          </div>
          <div class="history-meta">
            INFOPOL: <strong>${infopol}</strong> · Fecha: ${escapeHtml(fechaDoc)}${String(d.oficialGuardia || '').trim() ? `<br/>Of. Guardia: <strong>${escapeHtml(String(d.oficialGuardia).trim())}</strong>` : ''}<br/>
            Guardado: ${escapeHtml(formatDateTimeShort(item.updatedAt || item.savedAt))}
          </div>
          <div class="history-actions">
            <button type="button" class="h-btn primary" data-action="load" data-id="${escapeHtml(item.id)}">Cargar</button>
            <button type="button" class="h-btn acta" data-action="acta" data-id="${escapeHtml(item.id)}">Actas</button>
            <button type="button" class="h-btn wa" data-action="wa" data-id="${escapeHtml(item.id)}">WhatsApp</button>
            <button type="button" class="h-btn" data-action="pdf" data-id="${escapeHtml(item.id)}">PDF</button>
            <button type="button" class="h-btn json" data-action="json" data-id="${escapeHtml(item.id)}">JSON</button>
            <button type="button" class="h-btn danger" data-action="delete" data-id="${escapeHtml(item.id)}" aria-label="Eliminar">✕</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function loadHistoryRecord(id) {
    const item = getHistory().find((r) => r.id === id);
    if (!item) return;

    activeRecordId = item.id;
    entregaState.isHistoryPreview = false;
    entregaState.recordId = item.id;
    applyFormData(item.data || {});
    applyEntregaEspecies(item.entregaEspecies || [], { updateDraft: true });
    loadSignatureDataUrl(item.signature || null);
    saveFormToStorage();
    closeModal(historyModal);
    showToast('Guía cargada desde el historial');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function deleteHistoryRecord(id) {
    const ok = window.confirm('¿Deseas eliminar esta guía del historial?');
    if (!ok) return;

    const list = getHistory().filter((r) => r.id !== id);
    if (activeRecordId === id) activeRecordId = null;
    setHistory(list);
    saveFormToStorage();
    renderHistoryList();
    showToast('Guía eliminada del historial');
  }

  async function shareHistoryRecordPdf(id) {
    const item = getHistory().find((r) => r.id === id);
    if (!item) return;
    await sharePdfToWhatsApp(item.data || {}, item.signature || null, { skipAutoHistory: true });
  }

  function shareHistoryRecordWa(id) {
    const item = getHistory().find((r) => r.id === id);
    if (!item) return;
    const text = buildWhatsAppText(item.data || {});
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  function openHistoryRecordActa(id) {
    const item = getHistory().find((r) => r.id === id);
    if (!item) return;
    openActasMenu(item.data || {}, {
      skipAutoHistory: true,
      recordId: item.id,
      entregaEspecies: item.entregaEspecies || []
    });
  }

  // ==================== EXPORTAR / IMPORTAR JSON (WHATSAPP) ====================
  function buildJsonFileName(records, isAll = false) {
    if (isAll || records.length !== 1) {
      const now = new Date();
      const stamp = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
      return `HISTORIAL_GUIAS_BICRIM_SAN_JAVIER_${stamp}.json`;
    }
    const d = records[0].data || {};
    const tipo = getTipoIngreso(d);
    const nombre = (cleanVal(d.nombresApellidos) || 'SIN_NOMBRE')
      .replace(/[^A-Z0-9Ñ]+/g, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 32);
    const ci = (cleanVal(d.cedulaIdentidad) || '')
      .replace(/[^A-Z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
    return `GUIA_${tipo}_${nombre}${ci ? `_${ci}` : ''}.json`;
  }

  async function shareJsonRecordsToWhatsApp(records, { isAll = false } = {}) {
    if (!Array.isArray(records) || records.length === 0) {
      showToast('No hay guías guardadas para exportar');
      return;
    }

    const payload = {
      schema: 'bicrim_san_javier_guia_v1',
      exportedAt: new Date().toISOString(),
      type: isAll ? 'all' : 'single',
      records
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const filename = buildJsonFileName(records, isAll);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });

    const title = isAll
      ? `HISTORIAL GUÍAS BICRIM SAN JAVIER (${records.length})`
      : (cleanVal(records[0].title) || buildHistoryTitle(records[0].data || {}));

    try {
      // Intentar compartir archivo JSON directo (abre WhatsApp / apps del celular)
      let fileToShare = new File([blob], filename, { type: 'application/json' });
      if (navigator.canShare && !navigator.canShare({ files: [fileToShare] })) {
        // Algunos dispositivos Android aceptan text/plain para archivos .json al compartir en WhatsApp
        fileToShare = new File([blob], filename, { type: 'text/plain' });
      }

      if (navigator.canShare && navigator.canShare({ files: [fileToShare] })) {
        await navigator.share({
          title,
          text: `${title} (Archivo JSON para importar en Guía de Ingreso)`,
          files: [fileToShare]
        });
        showToast('JSON enviado correctamente');
        return;
      }

      // Respaldo en PC o navegadores sin Web Share de archivos: descargar el .json para adjuntar en WhatsApp
      downloadBlob(blob, filename);
      showToast('JSON descargado. Adjúntalo en WhatsApp para enviarlo.', 3800);
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      downloadBlob(blob, filename);
      showToast('JSON descargado. Adjúntalo en WhatsApp para enviarlo.', 3800);
    }
  }

  async function shareHistoryRecordJson(id) {
    const item = getHistory().find((r) => r.id === id);
    if (!item) return;
    await shareJsonRecordsToWhatsApp([item], { isAll: false });
  }

  async function exportAllHistoryJson() {
    const list = getHistory();
    await shareJsonRecordsToWhatsApp(list, { isAll: true });
  }

  function normalizeImportedRecord(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const isWrapped = raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data);
    const rawData = isWrapped ? raw.data : raw;

    const cleanData = {};
    let hasKnownField = false;
    FIELD_IDS.forEach((id) => {
      if (rawData[id] !== undefined && rawData[id] !== null && String(rawData[id]).trim() !== '') {
        cleanData[id] = cleanVal(rawData[id]);
        hasKnownField = true;
      } else {
        cleanData[id] = '';
      }
    });

    if (!hasKnownField) return null;
    cleanData.tipoIngreso = getTipoIngreso(cleanData);
    cleanData.cedulaIdentidad = formatRutValue(cleanData.cedulaIdentidad);

    const nowIso = new Date().toISOString();
    const id = (isWrapped && typeof raw.id === 'string' && raw.id.trim())
      ? raw.id.trim()
      : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

    return {
      id,
      savedAt: (isWrapped && raw.savedAt) ? raw.savedAt : nowIso,
      updatedAt: (isWrapped && raw.updatedAt) ? raw.updatedAt : nowIso,
      tipoIngreso: cleanData.tipoIngreso,
      title: buildHistoryTitle(cleanData),
      data: cleanData,
      signature: (isWrapped && typeof raw.signature === 'string' && raw.signature.startsWith('data:image/'))
        ? raw.signature
        : null,
      entregaEspecies: normalizeEspeciesList(isWrapped ? raw.entregaEspecies : raw.entregaEspecies)
    };
  }

  function importJsonFromFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const text = String(ev.target.result || '').replace(/^\uFEFF/, '').trim();
        const parsed = JSON.parse(text);

        let rawList = [];
        if (Array.isArray(parsed)) {
          rawList = parsed;
        } else if (parsed && Array.isArray(parsed.records)) {
          rawList = parsed.records;
        } else if (parsed && typeof parsed === 'object') {
          rawList = [parsed];
        }

        const imported = rawList.map(normalizeImportedRecord).filter(Boolean);
        if (imported.length === 0) {
          showToast('El archivo no contiene datos válidos de Guía JSON', 3400);
          return;
        }

        const currentList = getHistory();
        // Integrar en historial sin duplicar IDs (los importados quedan arriba)
        const importedIds = new Set(imported.map((r) => r.id));
        const remaining = currentList.filter((r) => !importedIds.has(r.id));
        const merged = [...imported, ...remaining];
        setHistory(merged);
        renderHistoryList();

        if (imported.length === 1) {
          const rec = imported[0];
          activeRecordId = rec.id;
          entregaState.isHistoryPreview = false;
          entregaState.recordId = rec.id;
          applyFormData(rec.data);
          applyEntregaEspecies(rec.entregaEspecies || [], { updateDraft: true });
          loadSignatureDataUrl(rec.signature || null);
          saveFormToStorage();
          closeModal(historyModal);
          showToast('JSON importado: datos cargados en la guía', 3400);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          showToast(`${imported.length} guías importadas al historial`, 3400);
        }
      } catch (_) {
        showToast('Error al leer el archivo JSON. Verifica el archivo.', 3400);
      }
    };
    reader.onerror = () => {
      showToast('No se pudo leer el archivo seleccionado', 3200);
    };
    reader.readAsText(file, 'UTF-8');
  }

  // ==================== FIRMA TÁCTIL (CANVAS) ====================
  function loadSignatureDataUrl(dataUrl) {
    sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
    if (!dataUrl) {
      hasSignature = false;
      sigPlaceholder.classList.remove('hidden');
      saveSignatureToStorage();
      return;
    }

    const img = new Image();
    img.onload = () => {
      sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
      sigCtx.drawImage(img, 0, 0, sigCanvas.width, sigCanvas.height);
      hasSignature = true;
      sigPlaceholder.classList.add('hidden');
      saveSignatureToStorage();
    };
    img.src = dataUrl;
  }

  function initSignaturePad() {
    sigCtx.lineCap = 'round';
    sigCtx.lineJoin = 'round';
    sigCtx.strokeStyle = '#000000';
    sigCtx.lineWidth = 3.2;

    function getPos(e) {
      const rect = sigCanvas.getBoundingClientRect();
      const scaleX = sigCanvas.width / rect.width;
      const scaleY = sigCanvas.height / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    }

    sigCanvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sigCanvas.setPointerCapture(e.pointerId);
      isDrawing = true;
      const pos = getPos(e);
      sigCtx.beginPath();
      sigCtx.moveTo(pos.x, pos.y);
      sigCtx.lineTo(pos.x + 0.1, pos.y + 0.1);
      sigCtx.stroke();
      hasSignature = true;
      sigPlaceholder.classList.add('hidden');
    });

    sigCanvas.addEventListener('pointermove', (e) => {
      if (!isDrawing) return;
      e.preventDefault();
      const pos = getPos(e);
      sigCtx.lineTo(pos.x, pos.y);
      sigCtx.stroke();
    });

    function endStroke() {
      if (!isDrawing) return;
      isDrawing = false;
      sigCtx.closePath();
      saveSignatureToStorage();
    }

    sigCanvas.addEventListener('pointerup', endStroke);
    sigCanvas.addEventListener('pointercancel', endStroke);

    try {
      const savedSig = localStorage.getItem(SIG_STORAGE_KEY);
      if (savedSig) loadSignatureDataUrl(savedSig);
    } catch (_) {}
  }

  function saveSignatureToStorage() {
    try {
      if (hasSignature) {
        localStorage.setItem(SIG_STORAGE_KEY, sigCanvas.toDataURL('image/png'));
      } else {
        localStorage.removeItem(SIG_STORAGE_KEY);
      }
    } catch (_) {}
  }

  function clearSignature() {
    sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
    hasSignature = false;
    sigPlaceholder.classList.remove('hidden');
    saveSignatureToStorage();
  }

  function getSignatureDataUrl() {
    return hasSignature ? sigCanvas.toDataURL('image/png') : null;
  }

  // ==================== TEXTO RESUMEN (SIN LÍNEAS DE LLENADO, MAYÚSCULAS) ====================
  function buildWhatsAppText(d) {
    const tipo = getTipoIngreso(d);
    const fechaNacParts = [d.nacDia, d.nacMes, d.nacAnio].filter(Boolean).join(' - ');
    const lugarFechaNac = [d.lugarNacimiento, fechaNacParts].filter(Boolean).join(', ');
    const padres = [d.nombrePadre, d.nombreMadre].filter(Boolean).join(' Y ');
    const hora = (d.horaHH || d.horaMM) ? `${d.horaHH || '00'}:${d.horaMM || '00'}` : '';
    const fechaIngreso = `San Javier, ${d.fechaDia || ''} de ${d.fechaMes || ''} del año ${d.fechaAnio || ''}`;

    const lines = [
      '*POLICIA DE INVESTIGACIONES DE CHILE*',
      `*${getUnitTitle()}*`,
      '',
      `INFOPOL: ${d.infopol}`,
      `Remisoria: ${d.remisoria}`,
      `Orden Egreso: ${d.ordenEgreso}`,
      '',
      `*GUÍA DE INGRESO DE ${tipo}*`,
      fechaIngreso,
      `Hora de Ingreso: ${hora}`,
      '',
      `Nombres y Apellidos: ${d.nombresApellidos}`,
      `Nombres supuesto: ${d.nombresSupuesto}`,
      `Apodos: ${d.apodos}`,
      `Nacionalidad: ${d.nacionalidad}`,
      `Lugar y fecha de nacimiento: ${lugarFechaNac}${d.edad ? `   EDAD: ${d.edad}` : ''}`,
      `Nombre de los padres: ${padres}`,
      `Cédula de Identidad Nº: ${d.cedulaIdentidad}`,
      `Escolaridad: ${d.escolaridad}`,
      `Prontuario penal: ${buildProntuarioText(d)}`,
      `Profesión u oficio: ${d.profesionOficio}`,
      `Lugar de Trabajo: ${d.lugarTrabajo}`,
      `Estado Civil: ${d.estadoCivil}`,
      `Nombre de Cónyuge: ${d.nombreConyuge}`,
      `Nombre de Conviviente: ${d.nombreConviviente}`,
      `Domicilio: ${d.domicilio}`,
      `Comuna: ${d.comuna}`,
      `Fono: ${d.fono}`,
      `Quien ingresa detenido por: ${d.detenidoPor}`,
      `RUC Nº: ${d.ruc}   RIT Nº: ${d.rit}   ROL N°: ${d.rol}   Fecha orden: ${d.fechaOrden}`,
      `Tribunal: ${d.tribunal}`,
      ...(tipo === 'ARRESTADO' ? [`Deuda Pensión Alimentos: $ ${d.deudaAlimentos}`] : []),
      `Lugar de detención: ${d.lugarDetencion}`,
      `Oficial Aprehensor: ${d.oficialAprehensor}`,
      `Asetec: ${buildAsetecText(d)}`,
      `Avisa a: ${d.avisaA}`
    ];

    return lines.join('\n');
  }

  // ==================== GENERADOR DE DOCUMENTO OFICIAL (ARIAL, SIN LÍNEAS DE CAMPO) ====================
  function wrapTextLines(ctx, text, maxWidth) {
    const clean = cleanVal(text);
    if (!clean) return [''];
    const paragraphs = clean.split(/\r?\n/);
    const lines = [];

    paragraphs.forEach((paragraph) => {
      const words = paragraph.split(/\s+/).filter(Boolean);
      if (words.length === 0) {
        lines.push('');
        return;
      }
      let current = words[0];
      for (let i = 1; i < words.length; i++) {
        const candidate = `${current} ${words[i]}`;
        if (ctx.measureText(candidate).width <= maxWidth) {
          current = candidate;
        } else {
          lines.push(current);
          current = words[i];
        }
      }
      lines.push(current);
    });

    return lines;
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function buildLugarFechaNacText(d) {
    const fechaNacStr = [d.nacDia, d.nacMes, d.nacAnio].filter(Boolean).join(' - ');
    const lugarFecha = [cleanVal(d.lugarNacimiento), fechaNacStr].filter(Boolean).join(', ');
    const edad = cleanVal(d.edad);
    if (lugarFecha && edad) return `${lugarFecha}   EDAD: ${edad}`;
    if (lugarFecha) return lugarFecha;
    if (edad) return `EDAD: ${edad}`;
    return '';
  }

  async function renderOfficialDocumentCanvas(d, sigOverride = undefined) {
    // Hoja Oficio Chileno (216 x 330 mm / 8.5 x 13 in) a 300 DPI (2550 x 3900 px)
    const SCALE = 2;
    const W = 1275;
    const marginX = 86;
    const contentW = W - marginX * 2;
    const fontRegular = '24px Arial, Helvetica, sans-serif';
    const fontBold = 'bold 24px Arial, Helvetica, sans-serif';
    const fontVal = '24px Arial, Helvetica, sans-serif';
    const lineH = 37;

    const tipo = getTipoIngreso(d);
    const padresStr = [cleanVal(d.nombrePadre), cleanVal(d.nombreMadre)].filter(Boolean).join(' Y ');

    const measureCanvas = document.createElement('canvas');
    const mCtx = measureCanvas.getContext('2d');

    // Columna fija para alinear los ":" de la tabla principal igual al documento original
    const colonX = marginX + 362;
    const valColX = colonX + 20;
    const tabbedValW = W - marginX - valColX;

    // 1) Bloque principal tabulado (orden exacto del documento original)
    const tabbedRows = [
      { label: 'Nombres y Apellidos', value: d.nombresApellidos },
      { label: 'Nombres supuesto', value: d.nombresSupuesto },
      { label: 'Apodos', value: d.apodos },
      { label: 'Nacionalidad', value: d.nacionalidad },
      { label: 'Lugar y fecha de nacimiento', value: buildLugarFechaNacText(d), rawFormatted: true },
      { label: 'Nombre de los padres', value: padresStr },
      { label: 'Cédula de Identidad Nº', value: d.cedulaIdentidad },
      { label: 'Escolaridad', value: d.escolaridad },
      { label: 'Prontuario penal', value: buildProntuarioText(d), highlightRed: isReorpe(d.prontuarioPenal) },
      { label: 'Profesión u oficio', value: d.profesionOficio },
      { label: 'Lugar de Trabajo', value: d.lugarTrabajo },
      { label: 'Estado Civil', value: d.estadoCivil },
      { label: 'Nombre de Cónyuge', value: d.nombreConyuge },
      { label: 'Nombre de Conviviente', value: d.nombreConviviente },
      { label: 'Domicilio', value: d.domicilio },
      { label: 'Comuna', value: d.comuna },
      { label: 'Fono', value: d.fono }
    ];

    // 2) Bloque inferior de detención y causa (orden exacto del documento original)
    const inlineRows = [
      { label: 'Quien ingresa detenido por:', value: d.detenidoPor },
      { type: 'rucRow' },
      { label: 'Tribunal:', value: d.tribunal },
      ...(tipo === 'ARRESTADO' ? [{ label: 'Deuda Pensión Alimentos: $', value: d.deudaAlimentos }] : []),
      { label: 'Lugar de detención:', value: d.lugarDetencion },
      { label: 'Oficial Aprehensor:', value: d.oficialAprehensor },
      { label: 'Asetec:', value: buildAsetecText(d), minLines: 2, highlightRed: isReorpe(d.asetecTipo) },
      { label: 'Avisa a:', value: d.avisaA }
    ];

    // Calcular altura lógica total para que nunca se corte texto
    let estimatedBodyH = 0;
    mCtx.font = fontVal;
    tabbedRows.forEach((row) => {
      const text = row.rawFormatted ? row.value : cleanVal(row.value);
      const lines = wrapTextLines(mCtx, text, tabbedValW);
      estimatedBodyH += Math.max(1, lines.length) * lineH + 5;
    });

    inlineRows.forEach((row) => {
      if (row.type === 'rucRow') {
        estimatedBodyH += lineH * 1.5 + 8;
        return;
      }
      mCtx.font = fontBold;
      const lw = mCtx.measureText(row.label).width + 12;
      mCtx.font = fontVal;
      const text = cleanVal(row.value);
      const lines = wrapTextLines(mCtx, text, Math.max(240, contentW - lw));
      const count = Math.max(row.minLines || 1, lines.length);
      estimatedBodyH += count * lineH + 7;
    });

    // Altura mínima Hoja Oficio (1950px lógicos = 3900px a 300 DPI)
    const H = Math.max(1950, 680 + estimatedBodyH + 240);

    const canvas = document.createElement('canvas');
    canvas.width = W * SCALE;
    canvas.height = H * SCALE;
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Fondo blanco limpio
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    let y = 84;

    // 1. Encabezado institucional a la izquierda (igual a la foto 2)
    ctx.fillStyle = '#000000';
    ctx.font = '24px Arial, Helvetica, sans-serif';
    ctx.fillText('POLICIA DE INVESTIGACIONES DE CHILE', marginX, y);
    y += 30;

    ctx.font = '21px Arial, Helvetica, sans-serif';
    const brigadaText = getUnitTitle();
    const brigadaX = marginX + 26;
    ctx.fillText(brigadaText, brigadaX, y);
    const brigadaW = ctx.measureText(brigadaText).width;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(brigadaX, y + 4);
    ctx.lineTo(brigadaX + brigadaW, y + 4);
    ctx.stroke();

    // 2. INFOPOL / Remisoria / Orden Egreso al costado derecho (igual a la foto 2)
    const metaRightX = W - marginX - 410;
    const metaMaxW = W - marginX - metaRightX;
    let metaY = y + 36;
    const topMeta = [
      { label: 'INFOPOL :', value: d.infopol },
      { label: 'Remisoria :', value: d.remisoria },
      { label: 'Orden Egreso:', value: d.ordenEgreso }
    ];
    topMeta.forEach((item) => {
      ctx.font = fontBold;
      ctx.fillText(item.label, metaRightX, metaY);
      const lw = ctx.measureText(item.label).width + 10;
      ctx.font = fontVal;
      const valTxt = cleanVal(item.value);
      if (valTxt) {
        ctx.fillText(valTxt, metaRightX + lw, metaY, Math.max(80, metaMaxW - lw));
      }
      metaY += 34;
    });

    y = metaY + 26;

    // 3. Título principal centrado y subrayado (DETENIDO / ARRESTADO)
    ctx.font = 'bold 28px Arial, Helvetica, sans-serif';
    const title = `GUÍA DE INGRESO DE ${tipo}`;
    const titleW = ctx.measureText(title).width;
    const titleX = (W - titleW) / 2;
    ctx.fillText(title, titleX, y);
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(titleX, y + 6);
    ctx.lineTo(titleX + titleW, y + 6);
    ctx.stroke();

    // 3 espacios (3 líneas en blanco) después del título
    y += lineH * 3 + 16;

    // 4. Fecha y Hora de Ingreso
    ctx.font = fontRegular;
    const fechaStr = `San Javier, ${d.fechaDia || ''} de ${d.fechaMes || ''} del año ${d.fechaAnio || ''}`;
    ctx.fillText(fechaStr, marginX, y, contentW);
    y += lineH + 2;

    ctx.font = fontBold;
    const hLabel = 'Hora de Ingreso:';
    ctx.fillText(hLabel, marginX, y);
    const hLabelW = ctx.measureText(hLabel).width + 10;
    ctx.font = fontVal;
    const horaVal = (d.horaHH || d.horaMM) ? `${d.horaHH || '00'}:${d.horaMM || '00'}` : '';
    if (horaVal) ctx.fillText(horaVal, marginX + hLabelW, y);

    // 2 espacios (2 líneas en blanco) después de Hora de Ingreso
    y += lineH * 2 + 16;

    // 5. Bloque principal tabulado (Nombres y Apellidos -> Fono)
    tabbedRows.forEach((row) => {
      ctx.fillStyle = '#000000';
      ctx.font = fontBold;
      ctx.fillText(row.label, marginX, y);
      ctx.fillText(':', colonX, y);

      ctx.fillStyle = row.highlightRed ? '#dc2626' : '#000000';
      ctx.font = row.highlightRed ? fontBold : fontVal;
      const formattedValue = row.rawFormatted ? row.value : cleanVal(row.value);
      const lines = wrapTextLines(ctx, formattedValue, tabbedValW);

      lines.forEach((lineText) => {
        if (lineText) ctx.fillText(lineText, valColX, y, tabbedValW);
        y += lineH;
      });
      ctx.fillStyle = '#000000';
      y += 5;
    });

    // 2 espacios (2 líneas en blanco) después de Fono
    y += lineH * 2;

    // 6. Bloque inferior (Quien ingresa detenido por -> Avisa a)
    inlineRows.forEach((row) => {
      if (row.type === 'rucRow') {
        const segments = [
          { lbl: 'RUC Nº:', val: cleanVal(d.ruc) },
          { lbl: 'RIT Nº:', val: cleanVal(d.rit) },
          { lbl: 'ROL N°:', val: cleanVal(d.rol) },
          { lbl: 'Fecha orden:', val: cleanVal(d.fechaOrden) }
        ];

        let curX = marginX;
        segments.forEach((seg, idx) => {
          ctx.font = fontBold;
          const lblW = ctx.measureText(seg.lbl).width;
          ctx.font = fontVal;
          const valW = Math.max(seg.val ? ctx.measureText(seg.val).width : 72, 40);
          const segW = lblW + 8 + valW + (idx < segments.length - 1 ? 26 : 0);

          if (curX > marginX && curX + segW > W - marginX) {
            y += lineH;
            curX = marginX;
          }

          ctx.font = fontBold;
          ctx.fillText(seg.lbl, curX, y);
          curX += lblW + 8;

          ctx.font = fontVal;
          if (seg.val) {
            ctx.fillText(seg.val, curX, y, Math.max(80, W - marginX - curX));
          }
          curX += valW + 26;
        });

        y += lineH + 7;
        return;
      }

      ctx.fillStyle = '#000000';
      ctx.font = fontBold;
      ctx.fillText(row.label, marginX, y);
      const labelW = ctx.measureText(row.label).width + 12;
      const valX = marginX + labelW;
      const maxFirstW = Math.max(240, contentW - labelW);

      ctx.fillStyle = row.highlightRed ? '#dc2626' : '#000000';
      ctx.font = row.highlightRed ? fontBold : fontVal;
      const formattedValue = cleanVal(row.value);
      const lines = wrapTextLines(ctx, formattedValue, maxFirstW);

      lines.forEach((lineText, idx) => {
        const tx = idx === 0 ? valX : marginX;
        const maxW = idx === 0 ? maxFirstW : contentW;
        if (lineText) ctx.fillText(lineText, tx, y, maxW);
        y += lineH;
      });
      ctx.fillStyle = '#000000';

      if (row.minLines && lines.length < row.minLines) {
        y += (row.minLines - lines.length) * lineH;
      }

      y += 7;
    });

    // 7. Firma Aprehensor (abajo derecha)
    const sigUrl = sigOverride !== undefined ? sigOverride : getSignatureDataUrl();
    const sigImg = await loadImage(sigUrl);
    const sigBlockW = 390;
    const sigBlockX = W - marginX - sigBlockW;
    const sigLineY = Math.max(y + 115, H - 125);

    if (sigImg) {
      const maxSigW = 340;
      const maxSigH = 115;
      const ratio = Math.min(maxSigW / sigImg.width, maxSigH / sigImg.height);
      const drawW = sigImg.width * ratio;
      const drawH = sigImg.height * ratio;
      const drawX = sigBlockX + (sigBlockW - drawW) / 2;
      const drawY = sigLineY - drawH + 12;
      ctx.drawImage(sigImg, drawX, drawY, drawW, drawH);
    }

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sigBlockX, sigLineY);
    ctx.lineTo(sigBlockX + sigBlockW, sigLineY);
    ctx.stroke();

    ctx.fillStyle = '#000000';
    ctx.font = 'bold 23px Arial, Helvetica, sans-serif';
    const sigCaption = 'Firma Aprehensor';
    const sigCapW = ctx.measureText(sigCaption).width;
    ctx.fillText(sigCaption, sigBlockX + (sigBlockW - sigCapW) / 2, sigLineY + 32);

    return canvas;
  }

  // ==================== GENERADOR PDF VECTORIAL 1.4 (NITIDEZ INFINITA, 100% OFFLINE) ====================
  function dataUrlToUint8Array(dataUrl) {
    const base64 = dataUrl.split(',')[1];
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function sanitizeWinAnsi(str) {
    return (str || '')
      .toString()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, '-')
      .replace(/\u2026/g, '...')
      .replace(/\u00A0/g, ' ');
  }

  function encodeWinAnsiPdfLiteral(str) {
    const clean = sanitizeWinAnsi(str);
    const bytes = [0x28]; // '('
    for (let i = 0; i < clean.length; i++) {
      let code = clean.charCodeAt(i);
      if (code > 255) code = 63; // '?'
      if (code === 0x28 || code === 0x29 || code === 0x5C) {
        bytes.push(0x5C); // escape (, ), \
      }
      bytes.push(code);
    }
    bytes.push(0x29); // ')'
    return new Uint8Array(bytes);
  }

  async function buildSignatureJpegBytes(sigUrl) {
    const img = await loadImage(sigUrl);
    if (!img) return null;
    const c = document.createElement('canvas');
    c.width = img.width || 600;
    c.height = img.height || 220;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return {
      bytes: dataUrlToUint8Array(c.toDataURL('image/jpeg', 0.96)),
      width: c.width,
      height: c.height
    };
  }

  async function buildVectorPdfBlob(d, sigOverride = undefined) {
    // Hoja Oficio Chileno: 216 x 330 mm (8.5 x 13 in = 612 x 936 pt)
    const pageW = 612;
    const marginX = 44;
    const contentW = pageW - marginX * 2;
    const fs = 11;
    const lineH = 16.8;

    const tipo = getTipoIngreso(d);
    const padresStr = [cleanVal(d.nombrePadre), cleanVal(d.nombreMadre)].filter(Boolean).join(' Y ');

    // Canvas auxiliar para medir anchos exactos de Arial/Helvetica en puntos
    const mCanvas = document.createElement('canvas');
    const mCtx = mCanvas.getContext('2d');
    function measurePt(text, size, bold = false) {
      mCtx.font = `${bold ? 'bold ' : ''}${size}px Arial, Helvetica, sans-serif`;
      return mCtx.measureText(text || '').width;
    }

    function wrapPt(text, maxW, size, bold = false) {
      const clean = sanitizeWinAnsi(text);
      if (!clean) return [''];
      const paragraphs = clean.split(/\r?\n/);
      const out = [];
      paragraphs.forEach((p) => {
        const words = p.split(/\s+/).filter(Boolean);
        if (!words.length) {
          out.push('');
          return;
        }
        let current = words[0];
        for (let i = 1; i < words.length; i++) {
          const cand = `${current} ${words[i]}`;
          if (measurePt(cand, size, bold) <= maxW) {
            current = cand;
          } else {
            out.push(current);
            current = words[i];
          }
        }
        out.push(current);
      });
      return out;
    }

    const colonX = marginX + 172;
    const valColX = colonX + 10;
    const tabbedValW = pageW - marginX - valColX;

    const tabbedRows = [
      { label: 'Nombres y Apellidos', value: d.nombresApellidos },
      { label: 'Nombres supuesto', value: d.nombresSupuesto },
      { label: 'Apodos', value: d.apodos },
      { label: 'Nacionalidad', value: d.nacionalidad },
      { label: 'Lugar y fecha de nacimiento', value: buildLugarFechaNacText(d), rawFormatted: true },
      { label: 'Nombre de los padres', value: padresStr },
      { label: 'Cédula de Identidad Nº', value: d.cedulaIdentidad },
      { label: 'Escolaridad', value: d.escolaridad },
      { label: 'Prontuario penal', value: buildProntuarioText(d), highlightRed: isReorpe(d.prontuarioPenal) },
      { label: 'Profesión u oficio', value: d.profesionOficio },
      { label: 'Lugar de Trabajo', value: d.lugarTrabajo },
      { label: 'Estado Civil', value: d.estadoCivil },
      { label: 'Nombre de Cónyuge', value: d.nombreConyuge },
      { label: 'Nombre de Conviviente', value: d.nombreConviviente },
      { label: 'Domicilio', value: d.domicilio },
      { label: 'Comuna', value: d.comuna },
      { label: 'Fono', value: d.fono }
    ];

    const inlineRows = [
      { label: 'Quien ingresa detenido por:', value: d.detenidoPor },
      { type: 'rucRow' },
      { label: 'Tribunal:', value: d.tribunal },
      ...(tipo === 'ARRESTADO' ? [{ label: 'Deuda Pensión Alimentos: $', value: d.deudaAlimentos }] : []),
      { label: 'Lugar de detención:', value: d.lugarDetencion },
      { label: 'Oficial Aprehensor:', value: d.oficialAprehensor },
      { label: 'Asetec:', value: buildAsetecText(d), minLines: 2, highlightRed: isReorpe(d.asetecTipo) },
      { label: 'Avisa a:', value: d.avisaA }
    ];

    // Recolectamos operaciones en coordenadas top-down primero para calcular altura exacta
    const ops = [];
    let y = 42;

    // 1. Cabecera institucional izquierda
    ops.push({ type: 'text', x: marginX, y, size: 11.5, bold: false, text: 'POLICIA DE INVESTIGACIONES DE CHILE' });
    y += 14.5;

    const brigadaText = sanitizeWinAnsi(getUnitTitle());
    const brigadaX = marginX + 12;
    const brigadaW = measurePt(brigadaText, 10, false);
    ops.push({ type: 'text', x: brigadaX, y, size: 10, bold: false, text: brigadaText });
    ops.push({ type: 'line', x1: brigadaX, y1: y + 2, x2: brigadaX + brigadaW, y2: y + 2, lw: 0.75 });

    // 2. INFOPOL / Remisoria / Orden Egreso al costado derecho (como la foto 2)
    const metaRightX = pageW - marginX - 198;
    let metaY = y + 17;
    [
      { label: 'INFOPOL :', value: d.infopol },
      { label: 'Remisoria :', value: d.remisoria },
      { label: 'Orden Egreso:', value: d.ordenEgreso }
    ].forEach((item) => {
      ops.push({ type: 'text', x: metaRightX, y: metaY, size: fs, bold: true, text: item.label });
      const lw = measurePt(item.label, fs, true) + 5;
      const valTxt = cleanVal(item.value);
      if (valTxt) {
        ops.push({ type: 'text', x: metaRightX + lw, y: metaY, size: fs, bold: false, text: valTxt });
      }
      metaY += 16;
    });

    y = metaY + 12;

    // 3. Título centrado y subrayado
    const title = `GUÍA DE INGRESO DE ${tipo}`;
    const titleW = measurePt(title, 13, true);
    const titleX = (pageW - titleW) / 2;
    ops.push({ type: 'text', x: titleX, y, size: 13, bold: true, text: title });
    ops.push({ type: 'line', x1: titleX, y1: y + 2.8, x2: titleX + titleW, y2: y + 2.8, lw: 1.1 });

    // 3 espacios (3 líneas en blanco) después del título
    y += lineH * 3 + 8;

    // 4. Fecha y Hora de Ingreso
    const fechaStr = `San Javier, ${d.fechaDia || ''} de ${d.fechaMes || ''} del año ${d.fechaAnio || ''}`;
    ops.push({ type: 'text', x: marginX, y, size: fs, bold: false, text: fechaStr });
    y += lineH + 1;

    const hLabel = 'Hora de Ingreso:';
    const horaVal = (d.horaHH || d.horaMM) ? `${d.horaHH || '00'}:${d.horaMM || '00'}` : '';
    ops.push({ type: 'text', x: marginX, y, size: fs, bold: true, text: hLabel });
    if (horaVal) {
      ops.push({ type: 'text', x: marginX + measurePt(hLabel, fs, true) + 5, y, size: fs, bold: false, text: horaVal });
    }

    // 2 espacios (2 líneas en blanco) después de Hora de Ingreso
    y += lineH * 2 + 8;

    // 5. Bloque principal tabulado (Nombres y Apellidos -> Fono)
    tabbedRows.forEach((row) => {
      ops.push({ type: 'text', x: marginX, y, size: fs, bold: true, text: row.label });
      ops.push({ type: 'text', x: colonX, y, size: fs, bold: true, text: ':' });

      const formatted = row.rawFormatted ? row.value : cleanVal(row.value);
      const isRed = Boolean(row.highlightRed);
      const lines = wrapPt(formatted, tabbedValW, fs, isRed);
      lines.forEach((ln) => {
        if (ln) ops.push({ type: 'text', x: valColX, y, size: fs, bold: isRed, color: isRed ? 'red' : 'black', text: ln });
        y += lineH;
      });
      y += 1.2;
    });

    // 2 espacios (2 líneas en blanco) después de Fono
    y += lineH * 2;

    // 6. Bloque inferior (Quien ingresa detenido por -> Avisa a)
    inlineRows.forEach((row) => {
      if (row.type === 'rucRow') {
        const segments = [
          { lbl: 'RUC Nº:', val: cleanVal(d.ruc) },
          { lbl: 'RIT Nº:', val: cleanVal(d.rit) },
          { lbl: 'ROL N°:', val: cleanVal(d.rol) },
          { lbl: 'Fecha orden:', val: cleanVal(d.fechaOrden) }
        ];
        let curX = marginX;
        segments.forEach((seg, idx) => {
          const lblW = measurePt(seg.lbl, fs, true);
          const valW = Math.max(seg.val ? measurePt(seg.val, fs, false) : 34, 20);
          const segW = lblW + 4 + valW + (idx < segments.length - 1 ? 12 : 0);

          if (curX > marginX && curX + segW > pageW - marginX) {
            y += lineH;
            curX = marginX;
          }

          ops.push({ type: 'text', x: curX, y, size: fs, bold: true, text: seg.lbl });
          curX += lblW + 4;
          if (seg.val) {
            ops.push({ type: 'text', x: curX, y, size: fs, bold: false, text: seg.val });
          }
          curX += valW + 12;
        });
        y += lineH + 3;
        return;
      }

      ops.push({ type: 'text', x: marginX, y, size: fs, bold: true, text: row.label });
      const lw = measurePt(row.label, fs, true) + 6;
      const maxFirstW = Math.max(120, contentW - lw);
      const formatted = cleanVal(row.value);
      const isRed = Boolean(row.highlightRed);
      const lines = wrapPt(formatted, maxFirstW, fs, isRed);

      lines.forEach((ln, idx) => {
        const tx = idx === 0 ? marginX + lw : marginX;
        if (ln) ops.push({ type: 'text', x: tx, y, size: fs, bold: isRed, color: isRed ? 'red' : 'black', text: ln });
        y += lineH;
      });

      if (row.minLines && lines.length < row.minLines) {
        y += (row.minLines - lines.length) * lineH;
      }
      y += 2;
    });

    // 7. Firma Aprehensor (abajo derecha — Hoja Oficio 936 pt)
    const pageH = Math.max(936, Math.ceil(y + 104));
    const sigBlockW = 190;
    const sigBlockX = pageW - marginX - sigBlockW;
    const sigLineY = Math.max(y + 56, pageH - 60);

    const sigUrl = sigOverride !== undefined ? sigOverride : getSignatureDataUrl();
    const sigJpeg = await buildSignatureJpegBytes(sigUrl);

    if (sigJpeg) {
      const maxSigW = 160;
      const maxSigH = 54;
      const ratio = Math.min(maxSigW / sigJpeg.width, maxSigH / sigJpeg.height);
      const drawW = Number((sigJpeg.width * ratio).toFixed(2));
      const drawH = Number((sigJpeg.height * ratio).toFixed(2));
      const drawX = Number((sigBlockX + (sigBlockW - drawW) / 2).toFixed(2));
      const drawBottomPdfY = Number((pageH - sigLineY + 2).toFixed(2));
      ops.push({ type: 'image', x: drawX, yPdf: drawBottomPdfY, w: drawW, h: drawH });
    }

    ops.push({ type: 'line', x1: sigBlockX, y1: sigLineY, x2: sigBlockX + sigBlockW, y2: sigLineY, lw: 0.9 });
    const sigCaption = 'Firma Aprehensor';
    const sigCapW = measurePt(sigCaption, fs, true);
    ops.push({
      type: 'text',
      x: sigBlockX + (sigBlockW - sigCapW) / 2,
      y: sigLineY + 14,
      size: fs,
      bold: true,
      text: sigCaption
    });

    // Construir stream de contenido PDF en bytes (WinAnsi)
    const asciiEnc = new TextEncoder();
    const streamChunks = [];
    function pushStreamStr(s) {
      streamChunks.push(asciiEnc.encode(s));
    }

    // Color negro para texto y trazos
    pushStreamStr('0 0 0 rg 0 0 0 RG\n');

    ops.forEach((op) => {
      if (op.type === 'image') {
        pushStreamStr(`q\n${op.w} 0 0 ${op.h} ${op.x} ${op.yPdf} cm\n/Im0 Do\nQ\n`);
      } else if (op.type === 'line') {
        const py1 = (pageH - op.y1).toFixed(2);
        const py2 = (pageH - op.y2).toFixed(2);
        pushStreamStr(`${op.lw} w ${op.x1.toFixed(2)} ${py1} m ${op.x2.toFixed(2)} ${py2} l S\n`);
      } else if (op.type === 'text') {
        const py = (pageH - op.y).toFixed(2);
        const fontRef = op.bold ? '/F2' : '/F1';
        if (op.color === 'red') {
          pushStreamStr('0.86 0.15 0.15 rg\n');
        }
        pushStreamStr(`BT ${fontRef} ${op.size} Tf 1 0 0 1 ${op.x.toFixed(2)} ${py} Tm `);
        streamChunks.push(encodeWinAnsiPdfLiteral(op.text));
        pushStreamStr(' Tj ET\n');
        if (op.color === 'red') {
          pushStreamStr('0 0 0 rg\n');
        }
      }
    });

    let streamLen = 0;
    streamChunks.forEach((c) => { streamLen += c.length; });
    const contentBytes = new Uint8Array(streamLen);
    let pos = 0;
    streamChunks.forEach((c) => {
      contentBytes.set(c, pos);
      pos += c.length;
    });

    // Ensamblar documento PDF 1.4
    const pdfChunks = [];
    let byteOffset = 0;
    function pushBytes(u8) {
      pdfChunks.push(u8);
      byteOffset += u8.length;
    }
    function pushStr(s) {
      pushBytes(asciiEnc.encode(s));
    }

    const offsets = [0];
    const hasImg = Boolean(sigJpeg);
    const totalObjs = hasImg ? 7 : 6; // 1..6 ó 1..7 (Size = totalObjs + 1)

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    // 1: Catalog
    offsets[1] = byteOffset;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    // 2: Pages
    offsets[2] = byteOffset;
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    // 3: Page
    offsets[3] = byteOffset;
    const xobjPart = hasImg ? ' /XObject << /Im0 7 0 R >>' : '';
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
      `/Resources << /Font << /F1 4 0 R /F2 5 0 R >>${xobjPart} >> /Contents 6 0 R >>\nendobj\n`
    );

    // 4: Font Helvetica Regular (equivalente métrico vectorial de Arial)
    offsets[4] = byteOffset;
    pushStr('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');

    // 5: Font Helvetica Bold
    offsets[5] = byteOffset;
    pushStr('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');

    // 6: Content Stream
    offsets[6] = byteOffset;
    pushStr(`6 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('endstream\nendobj\n');

    // 7: Optional Signature Image XObject
    if (hasImg) {
      offsets[7] = byteOffset;
      pushStr(
        `7 0 obj\n<< /Type /XObject /Subtype /Image /Width ${sigJpeg.width} /Height ${sigJpeg.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${sigJpeg.bytes.length} >>\nstream\n`
      );
      pushBytes(sigJpeg.bytes);
      pushStr('\nendstream\nendobj\n');
    }

    // xref
    const xrefOffset = byteOffset;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }

    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

    return new Blob(pdfChunks, { type: 'application/pdf' });
  }

  // ==================== VERSIÓN IMPRIMIBLE (ARIAL, SIN LÍNEAS DE CAMPO) ====================
  function renderPrintDocument(d) {
    const v = (val) => escapeHtml(cleanVal(val));
    const tipo = getTipoIngreso(d);
    const sigUrl = getSignatureDataUrl();
    const fechaNac = [d.nacDia, d.nacMes, d.nacAnio].filter(Boolean).join(' - ');
    const lugarFecha = [d.lugarNacimiento, fechaNac].filter(Boolean).join(', ');
    const padres = [d.nombrePadre, d.nombreMadre].filter(Boolean).join(' Y ');
    const hora = (d.horaHH || d.horaMM) ? `${d.horaHH || '00'}:${d.horaMM || '00'}` : '';

    printDocument.innerHTML = `
      <div class="p-header">
        <div class="p-inst">POLICIA DE INVESTIGACIONES DE CHILE</div>
        <div class="p-unit"><span>${escapeHtml(getUnitTitle())}</span></div>
      </div>

      <div class="p-meta-right">
        <div><strong>INFOPOL :</strong> <span class="p-val-inline">${v(d.infopol)}</span></div>
        <div><strong>Remisoria :</strong> <span class="p-val-inline">${v(d.remisoria)}</span></div>
        <div><strong>Orden Egreso:</strong> <span class="p-val-inline">${v(d.ordenEgreso)}</span></div>
      </div>

      <div class="p-title"><span>GUÍA DE INGRESO DE ${escapeHtml(tipo)}</span></div>

      <div class="p-date-line">
        San Javier, ${v(d.fechaDia)} de ${v(d.fechaMes)} del año ${v(d.fechaAnio)}
      </div>
      <div class="p-hour-line">
        <strong>Hora de Ingreso:</strong> ${escapeHtml(hora)}
      </div>

      <div class="p-row"><span class="p-label">Nombres y Apellidos:</span><span class="p-val">${v(d.nombresApellidos)}</span></div>
      <div class="p-row"><span class="p-label">Nombres supuesto:</span><span class="p-val">${v(d.nombresSupuesto)}</span></div>
      <div class="p-row"><span class="p-label">Apodos:</span><span class="p-val">${v(d.apodos)}</span></div>
      <div class="p-row"><span class="p-label">Nacionalidad:</span><span class="p-val">${v(d.nacionalidad)}</span></div>
      <div class="p-row">
        <span class="p-label">Lugar y fecha de nacimiento:</span>
        <span class="p-val">${escapeHtml(buildLugarFechaNacText(d))}</span>
      </div>
      <div class="p-row"><span class="p-label">Nombre de los padres:</span><span class="p-val">${escapeHtml(padres)}</span></div>
      <div class="p-row"><span class="p-label">Cédula de Identidad Nº:</span><span class="p-val">${v(d.cedulaIdentidad)}</span></div>
      <div class="p-row"><span class="p-label">Escolaridad:</span><span class="p-val">${v(d.escolaridad)}</span></div>
      <div class="p-row"><span class="p-label">Prontuario penal:</span><span class="p-val ${isReorpe(d.prontuarioPenal) ? 'p-reorpe' : ''}">${escapeHtml(buildProntuarioText(d))}</span></div>
      <div class="p-row"><span class="p-label">Profesión u oficio:</span><span class="p-val">${v(d.profesionOficio)}</span></div>
      <div class="p-row"><span class="p-label">Lugar de Trabajo:</span><span class="p-val">${v(d.lugarTrabajo)}</span></div>
      <div class="p-row"><span class="p-label">Estado Civil:</span><span class="p-val">${v(d.estadoCivil)}</span></div>
      <div class="p-row"><span class="p-label">Nombre de Cónyuge:</span><span class="p-val">${v(d.nombreConyuge)}</span></div>
      <div class="p-row"><span class="p-label">Nombre de Conviviente:</span><span class="p-val">${v(d.nombreConviviente)}</span></div>
      <div class="p-row"><span class="p-label">Domicilio:</span><span class="p-val">${v(d.domicilio)}</span></div>
      <div class="p-row"><span class="p-label">Comuna:</span><span class="p-val">${v(d.comuna)}</span></div>
      <div class="p-row p-row-fono"><span class="p-label">Fono:</span><span class="p-val">${v(d.fono)}</span></div>
      <div class="p-row"><span class="p-label">Quien ingresa detenido por:</span><span class="p-val">${v(d.detenidoPor)}</span></div>
      <div class="p-row">
        <span class="p-label">RUC Nº:</span><span class="p-val-inline">${v(d.ruc)}</span>
        <span class="p-label">RIT Nº:</span><span class="p-val-inline">${v(d.rit)}</span>
        <span class="p-label">ROL N°:</span><span class="p-val-inline">${v(d.rol)}</span>
        <span class="p-label">Fecha orden:</span><span class="p-val-inline">${v(d.fechaOrden)}</span>
      </div>
      <div class="p-row"><span class="p-label">Tribunal:</span><span class="p-val">${v(d.tribunal)}</span></div>
      ${tipo === 'ARRESTADO' ? `<div class="p-row"><span class="p-label">Deuda Pensión Alimentos: $</span><span class="p-val">${v(d.deudaAlimentos)}</span></div>` : ''}
      <div class="p-row"><span class="p-label">Lugar de detención:</span><span class="p-val">${v(d.lugarDetencion)}</span></div>
      <div class="p-row"><span class="p-label">Oficial Aprehensor:</span><span class="p-val">${v(d.oficialAprehensor)}</span></div>

      <div class="p-asetec-box">
        <span class="p-label">Asetec:</span>
        <div class="p-asetec-text ${isReorpe(d.asetecTipo) ? 'p-reorpe' : ''}">${escapeHtml(buildAsetecText(d))}</div>
      </div>

      <div class="p-row"><span class="p-label">Avisa a:</span><span class="p-val">${v(d.avisaA)}</span></div>

      <div class="p-sig-block">
        <div class="p-sig-inner">
          ${sigUrl ? `<img class="p-sig-img" src="${sigUrl}" alt="Firma Aprehensor" />` : '<div style="height:54pt;"></div>'}
          <div class="p-sig-line">Firma Aprehensor</div>
        </div>
      </div>
    `;
  }

  // ==================== ENVÍO PDF POR WHATSAPP Y EXPORTACIONES ====================
  function buildPdfFileName(d) {
    const tipo = getTipoIngreso(d);
    const nombre = (cleanVal(d.nombresApellidos) || 'SIN_NOMBRE')
      .replace(/[^A-Z0-9Ñ]+/g, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 36);
    const ci = (formatRutValue(d.cedulaIdentidad) || 'SIN_CI')
      .replace(/[^A-Z0-9Ñ.-]+/g, '_');
    return `GUIA_DE_${tipo}_${nombre}_${ci}.pdf`;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function sharePdfToWhatsApp(customData = null, customSig = undefined, { skipAutoHistory = false } = {}) {
    try {
      showToast('Generando documento PDF...');
      const data = customData || getFormData();
      if (!skipAutoHistory && hasMeaningfulData(data)) {
        saveCurrentToHistory({ silent: true });
      }

      const pdfBlob = await buildVectorPdfBlob(data, customSig);
      const filename = buildPdfFileName(data);
      const pdfFile = new File([pdfBlob], filename, { type: 'application/pdf' });
      const tipo = getTipoIngreso(data);

      closeModal(shareModal);
      closeModal(previewModal);

      if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
        await navigator.share({
          title: `GUÍA DE INGRESO DE ${tipo} - BICRIM SAN JAVIER`,
          text: `GUÍA DE INGRESO DE ${tipo}: ${cleanVal(data.nombresApellidos) || 'DOCUMENTO OFICIAL'}`,
          files: [pdfFile]
        });
        showToast('PDF enviado');
      } else {
        // Fallback en navegadores de escritorio sin Web Share de archivos
        downloadBlob(pdfBlob, filename);
        showToast('PDF descargado. Adjúntalo en WhatsApp.', 3800);
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showToast('Error al compartir PDF. Usa Descargar PDF.');
    }
  }

  async function shareOfficialImage() {
    try {
      showToast('Generando imagen oficial...');
      const data = getFormData();
      if (hasMeaningfulData(data)) {
        saveCurrentToHistory({ silent: true });
      }
      const canvas = await renderOfficialDocumentCanvas(data);
      const filename = buildPdfFileName(data).replace(/\.pdf$/i, '.png');
      const pngBlob = await new Promise((resolve, reject) => {
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('PNG error'))), 'image/png');
      });
      const pngFile = new File([pngBlob], filename, { type: 'image/png' });
      const tipo = getTipoIngreso(data);

      closeModal(shareModal);
      if (navigator.canShare && navigator.canShare({ files: [pngFile] })) {
        await navigator.share({
          title: `GUÍA DE INGRESO DE ${tipo} - BICRIM SAN JAVIER`,
          text: `GUÍA DE INGRESO DE ${tipo}: ${cleanVal(data.nombresApellidos) || 'DOCUMENTO OFICIAL'}`,
          files: [pngFile]
        });
        showToast('Imagen compartida');
      } else {
        downloadBlob(pngBlob, filename);
        showToast('Imagen guardada. Adjúntala en WhatsApp desde tu galería.', 3600);
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showToast('No se pudo compartir la imagen.');
    }
  }

  async function downloadOfficialPdf() {
    try {
      showToast('Generando archivo PDF...');
      const data = getFormData();
      if (hasMeaningfulData(data)) {
        saveCurrentToHistory({ silent: true });
      }
      const pdfBlob = await buildVectorPdfBlob(data);
      downloadBlob(pdfBlob, buildPdfFileName(data));
      closeModal(shareModal);
      showToast('PDF oficial descargado');
    } catch (_) {
      showToast('Error al generar el PDF');
    }
  }

  function sendWhatsAppText() {
    const data = getFormData();
    if (hasMeaningfulData(data)) {
      saveCurrentToHistory({ silent: true });
    }
    const text = buildWhatsAppText(data);
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    closeModal(shareModal);
    closeModal(previewModal);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  async function copyWhatsAppText() {
    const data = getFormData();
    const text = buildWhatsAppText(data);
    try {
      await navigator.clipboard.writeText(text);
      closeModal(shareModal);
      showToast('Texto copiado en MAYÚSCULAS');
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      closeModal(shareModal);
      showToast('Texto copiado en MAYÚSCULAS');
    }
  }

  // ==================== INFORME WHATSAPP RESUMIDO (DETENIDO / ARRESTADO) ====================
  const INFORME_ACRONYMS = new Set([
    'CCP', 'PDI', 'BICRIM', 'SML', 'C.I.', 'RUC', 'RIT', 'ROL',
    'RETACO', 'REORPE', 'VIF', 'CESFAM', 'SAR', 'SAMU', 'SAPU',
    'N°', 'Nº', 'N.°', 'KM', 'II', 'III', 'IV', 'VI', 'VII', 'VIII', 'IX', 'X'
  ]);
  const INFORME_LOWER_WORDS = new Set([
    'de', 'del', 'la', 'las', 'los', 'el', 'y', 'e', 'o', 'u',
    'en', 'a', 'al', 'con', 'sin', 'por', 'para', 'su', 'sus'
  ]);

  function formatearPalabraInforme(token, isFirst) {
    if (!token) return '';
    // Conservar signos iniciales/finales (comas, puntos, paréntesis)
    const m = token.match(/^([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9°º.]*)([A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9°º.]+)(.*)$/);
    if (!m) return token;
    const [, pre, core, post] = m;
    const coreUpper = core.toLocaleUpperCase('es-CL');
    if (INFORME_ACRONYMS.has(coreUpper) || /^N[°º]\.?$/.test(coreUpper)) {
      return `${pre}${coreUpper}${post}`;
    }
    const coreLower = core.toLocaleLowerCase('es-CL');
    if (!isFirst && INFORME_LOWER_WORDS.has(coreLower)) {
      return `${pre}${coreLower}${post}`;
    }
    return `${pre}${coreLower.charAt(0).toLocaleUpperCase('es-CL')}${coreLower.slice(1)}${post}`;
  }

  function aTituloEspanol(texto, { lowercaseLeadingPhrase = false } = {}) {
    const clean = (texto || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const words = clean.split(' ');
    let result = words.map((w, idx) => formatearPalabraInforme(w, idx === 0)).join(' ');
    if (lowercaseLeadingPhrase) {
      result = result
        .replace(/^Su Domicilio Particular\b/i, 'su domicilio particular')
        .replace(/^Su Domicilio\b/i, 'su domicilio')
        .replace(/^Domicilio Particular\b/i, 'domicilio particular')
        .replace(/^Vía Pública\b/i, 'vía pública')
        .replace(/^Via Publica\b/i, 'vía pública')
        .replace(/^La Vía Pública\b/i, 'la vía pública');
    }
    return result;
  }

  function formatearFechaInformeGuia(d) {
    const hoy = new Date();
    const dia = d?.fechaDia ? pad2(d.fechaDia) : pad2(hoy.getDate());
    const mesIdx = MONTHS_ES.indexOf(cleanVal(d?.fechaMes));
    const mesShort = mesIdx >= 0 ? MONTHS_SHORT_ES[mesIdx] : MONTHS_SHORT_ES[hoy.getMonth()];
    const anio = cleanVal(d?.fechaAnio) || String(hoy.getFullYear());
    return `${dia}.${mesShort}.${anio}`;
  }

  function formatearNombreInforme(nombresApellidosRaw) {
    const { nombres, apellidos } = splitNombresApellidos(nombresApellidosRaw);
    const nom = nombres ? aTituloEspanol(nombres) : '';
    const ape = apellidos ? apellidos.toLocaleUpperCase('es-CL') : '';
    return [nom, ape].filter(Boolean).join(' ').trim();
  }

  function calcularEdadInforme(d) {
    const edadDirecta = cleanVal(d?.edad).replace(/\s*AÑOS?$/i, '').trim();
    if (edadDirecta) return edadDirecta;
    const day = parseInt(d?.nacDia, 10);
    const mon = parseInt(d?.nacMes, 10);
    const yr = parseInt(d?.nacAnio, 10);
    if (!day || !mon || !yr || yr < 1900 || mon < 1 || mon > 12 || day < 1 || day > 31) return '';
    const hoy = new Date();
    let edad = hoy.getFullYear() - yr;
    const diffMes = (hoy.getMonth() + 1) - mon;
    if (diffMes < 0 || (diffMes === 0 && hoy.getDate() < day)) edad--;
    return edad >= 0 && edad <= 125 ? String(edad) : '';
  }

  function formatearMontoCLP(montoRaw) {
    if (!montoRaw) return '';
    const soloDigitos = String(montoRaw).replace(/[^\d]/g, '');
    if (!soloDigitos || Number(soloDigitos) <= 0) return '';
    return soloDigitos.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function combinarAntecedentesInforme(d) {
    // Primero lo extraído de la Guía (Prontuario penal / Asetec) y al final Antecedentes adicionales,
    // siempre separados por coma (", ") y nunca por " y ".
    const baseParts = [
      buildProntuarioText(d),
      buildAsetecText(d)
    ].filter(Boolean);
    const extra = cleanVal(d?.antecedentesInforme);
    const rawParts = extra ? [...baseParts, extra] : baseParts;

    const unique = [];
    rawParts.forEach((part) => {
      const cleaned = part.replace(/[,.]\s*$/, '').trim();
      if (!cleaned) return;
      const lower = cleaned.toLowerCase();
      const alreadyIncluded = unique.some((u) => {
        const ul = u.toLowerCase();
        return ul === lower || ul.includes(lower);
      });
      if (!alreadyIncluded) {
        unique.push(cleaned);
      }
    });

    if (!unique.length) return '';
    return unique.map((u) => aTituloEspanol(u)).join(', ');
  }

  function formatearNacionalidadPorSexo(nacRaw, sexoRaw, estadoCivilRaw) {
    let sexo = cleanVal(sexoRaw);
    if (sexo !== 'HOMBRE' && sexo !== 'MUJER') {
      const ec = cleanVal(estadoCivilRaw);
      if (['SOLTERA', 'CASADA', 'DIVORCIADA', 'VIUDA', 'SEPARADA'].includes(ec)) {
        sexo = 'MUJER';
      } else {
        sexo = 'HOMBRE';
      }
    }
    const isMujer = sexo === 'MUJER';
    const raw = cleanVal(nacRaw) || (isMujer ? 'CHILENA' : 'CHILENO');

    const mapGenero = {
      CHILENA: ['Chileno', 'Chilena'],
      CHILENO: ['Chileno', 'Chilena'],
      VENEZOLANA: ['Venezolano', 'Venezolana'],
      VENEZOLANO: ['Venezolano', 'Venezolana'],
      COLOMBIANA: ['Colombiano', 'Colombiana'],
      COLOMBIANO: ['Colombiano', 'Colombiana'],
      PERUANA: ['Peruano', 'Peruana'],
      PERUANO: ['Peruano', 'Peruana'],
      BOLIVIANA: ['Boliviano', 'Boliviana'],
      BOLIVIANO: ['Boliviano', 'Boliviana'],
      HAITIANA: ['Haitiano', 'Haitiana'],
      HAITIANO: ['Haitiano', 'Haitiana'],
      ARGENTINA: ['Argentino', 'Argentina'],
      ARGENTINO: ['Argentino', 'Argentina'],
      ECUATORIANA: ['Ecuatoriano', 'Ecuatoriana'],
      ECUATORIANO: ['Ecuatoriano', 'Ecuatoriana'],
      BRASILEÑA: ['Brasileño', 'Brasileña'],
      BRASILEÑO: ['Brasileño', 'Brasileña'],
      DOMINICANA: ['Dominicano', 'Dominicana'],
      DOMINICANO: ['Dominicano', 'Dominicana'],
      ESPAÑOLA: ['Español', 'Española'],
      ESPAÑOL: ['Español', 'Española'],
      ALEMANA: ['Alemán', 'Alemana'],
      ALEMÁN: ['Alemán', 'Alemana'],
      FRANCESA: ['Francés', 'Francesa'],
      FRANCÉS: ['Francés', 'Francesa'],
      PORTUGUESA: ['Portugués', 'Portuguesa'],
      PORTUGUÉS: ['Portugués', 'Portuguesa'],
      INGLESA: ['Inglés', 'Inglesa'],
      INGLÉS: ['Inglés', 'Inglesa']
    };

    if (mapGenero[raw]) {
      return isMujer ? mapGenero[raw][1] : mapGenero[raw][0];
    }

    // Regla general para otros gentilicios en -o / -a (respetando invariables como BELGA, CROATA)
    const invariables = new Set(['BELGA', 'CROATA', 'MAYA', 'PERSA']);
    if (!invariables.has(raw) && !raw.includes(' ')) {
      if (!isMujer && raw.endsWith('A')) {
        return aTituloEspanol(`${raw.slice(0, -1)}O`);
      }
      if (isMujer && raw.endsWith('O')) {
        return aTituloEspanol(`${raw.slice(0, -1)}A`);
      }
    }

    return aTituloEspanol(raw);
  }

  function generarInformeArrestado(customData = null) {
    const d = customData || getFormData();
    const unidad = 'BICRIM SAN JAVIER';
    const motivo = cleanVal(d.detenidoPor) || 'ALIMENTO';
    const fechaFormateada = formatearFechaInformeGuia(d);

    const nombreCompleto = formatearNombreInforme(d.nombresApellidos) || 'SIN NOMBRE';
    const nacVal = cleanVal(d.nacionalidad).replace(/^NACIONALIDAD\s+/i, '').trim();
    const nacionalidad = nacVal ? `Nacionalidad ${aTituloEspanol(nacVal)}` : '';
    const edadRaw = calcularEdadInforme(d);
    const edadTexto = edadRaw ? `${edadRaw} Años` : '';
    const rut = formatRutValue(d.cedulaIdentidad);
    const rutTexto = rut
      ? (/PASAPORTE/i.test(rut) ? aTituloEspanol(rut) : `C.I. N° ${rut}`)
      : '';
    const antecedentes = combinarAntecedentesInforme(d);
    const montoFormateado = formatearMontoCLP(d.deudaAlimentos);

    const lugarBase = cleanVal(d.lugarDetencion) || cleanVal(d.domicilio);
    let lugarLimpio = lugarBase.replace(/^EN\s+/i, '').replace(/[.,]\s*$/, '').trim();
    const comunaLimpia = cleanVal(d.comuna).replace(/[.,]\s*$/, '').trim();

    let lugar = lugarLimpio ? aTituloEspanol(lugarLimpio, { lowercaseLeadingPhrase: true }) : '';
    const comuna = comunaLimpia ? aTituloEspanol(comunaLimpia) : '';
    if (comuna && lugar && !lugar.toLowerCase().includes(comuna.toLowerCase())) {
      lugar = `${lugar}, ${comuna}`;
    } else if (!lugar && comuna) {
      lugar = comuna;
    }

    const destinoRaw = cleanVal(d.destinoTraslado).replace(/^(AL|A)\s+/i, '').replace(/\.\s*$/, '').trim();
    const numOrdenEgreso = cleanVal(d.destinoTrasladoOtro).replace(/^N[°º]?\s*/i, '').replace(/\.\s*$/, '').trim();
    const isDejadoLibertadOrden = destinoRaw === 'DEJADO EN LIBERTAD, ORDEN DE EGRESO N°';
    const isDejadoLibertad = destinoRaw === 'DEJADO EN LIBERTAD' || destinoRaw.startsWith('DEJADO EN LIBERTAD');

    // Línea de datos del arrestado
    const detallesPersona = [
      nacionalidad,
      edadTexto,
      rutTexto,
      antecedentes
    ].filter(Boolean).join(', ');

    // Termina en coma si viene *Monto Adeudado*; si no, en punto.
    const cierreLineaPersona = montoFormateado ? ',' : '.';
    const lineaPersona = detallesPersona
      ? `*${nombreCompleto}*, ${detallesPersona}${cierreLineaPersona}`
      : `*${nombreCompleto}*${cierreLineaPersona}`;

    // Párrafo final de procedimiento
    let lineaProcedimiento = '';
    if (isDejadoLibertadOrden) {
      const egresoStr = numOrdenEgreso
        ? `dejado en libertad, orden de egreso N° ${numOrdenEgreso}`
        : 'dejado en libertad, orden de egreso N°';
      lineaProcedimiento = lugar
        ? `Arrestado en ${lugar}, posteriormente ${egresoStr}.`
        : `${egresoStr.charAt(0).toUpperCase()}${egresoStr.slice(1)}.`;
    } else if (isDejadoLibertad) {
      const libStr = destinoRaw === 'DEJADO EN LIBERTAD'
        ? 'dejado en libertad'
        : `dejado en libertad${aTituloEspanol(destinoRaw.slice('DEJADO EN LIBERTAD'.length))}`;
      lineaProcedimiento = lugar
        ? `Arrestado en ${lugar}, posteriormente ${libStr}.`
        : `${libStr.charAt(0).toUpperCase()}${libStr.slice(1)}.`;
    } else {
      const destino = destinoRaw ? aTituloEspanol(destinoRaw) : '';
      if (lugar && destino) {
        lineaProcedimiento = `Arrestado en ${lugar}, posteriormente trasladado al ${destino}.`;
      } else if (lugar) {
        lineaProcedimiento = `Arrestado en ${lugar}.`;
      } else if (destino) {
        lineaProcedimiento = `Trasladado al ${destino}.`;
      }
    }

    const lineas = [
      `${unidad} INFORMA ARRESTADO POR ${motivo}`,
      `*${fechaFormateada}*`,
      '',
      'ARRESTADO',
      lineaPersona
    ];

    // Regla: *Monto Adeudado* solo aparece si hay un monto ingresado (> 0)
    if (montoFormateado) {
      lineas.push(`*Monto Adeudado*: $ ${montoFormateado}.-`);
    }

    if (lineaProcedimiento) {
      lineas.push('', lineaProcedimiento);
    }

    return lineas.join('\n');
  }

  function updateWaInformePreview() {
    if (!waInformePreview) return;
    waInformePreview.textContent = generarInformeArrestado();
  }

  function openInformeArrestadoModal() {
    closeModal(shareModal);
    updateWaInformePreview();
    if (informeArrestadoModal) {
      openModal(informeArrestadoModal);
    } else {
      enviarInformeWhatsApp();
    }
  }

  function enviarInformeWhatsApp() {
    const data = getFormData();
    if (hasMeaningfulData(data)) {
      saveCurrentToHistory({ silent: true });
    }
    const mensaje = generarInformeArrestado(data);
    closeModal(shareModal);
    closeModal(informeArrestadoModal);
    closeModal(previewModal);
    const url = `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  async function copiarInformeWhatsApp() {
    const mensaje = generarInformeArrestado();
    const btn = document.getElementById('btnCopiarWhatsAppArrestado');
    try {
      await navigator.clipboard.writeText(mensaje);
    } catch (_) {
      const textarea = document.createElement('textarea');
      textarea.value = mensaje;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast('Informe WhatsApp copiado');
    if (btn) {
      const textoOriginal = btn.dataset.origLabel || btn.textContent;
      btn.dataset.origLabel = textoOriginal;
      btn.textContent = '✅ ¡Copiado!';
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.textContent = textoOriginal;
      }, 2000);
    }
  }

  window.generarInformeArrestado = generarInformeArrestado;
  window.enviarInformeWhatsApp = enviarInformeWhatsApp;
  window.copiarInformeWhatsApp = copiarInformeWhatsApp;

  // ==================== REPORTE DE DETENIDO (WHATSAPP - SOLO DETENIDO) ====================
  const reporteDetenidoState = {
    modusOperandi: 'NO',
    victimas: 'NO',
    especiesDroga: 'NO',
    estructuraCriminal: 'NO'
  };

  const repDetFieldMap = {
    modusOperandi: { wrapId: 'wrapRepModusOperandi', txtId: 'txtRepModusOperandi' },
    victimas: { wrapId: 'wrapRepVictimas', txtId: 'txtRepVictimas' },
    especiesDroga: { wrapId: 'wrapRepEspeciesDroga', txtId: 'txtRepEspeciesDroga' },
    estructuraCriminal: { wrapId: 'wrapRepEstructuraCriminal', txtId: 'txtRepEstructuraCriminal' }
  };

  function formatearFechaReporteDetenido(d) {
    const now = new Date();
    const dia = d?.fechaDia ? pad2(d.fechaDia) : pad2(now.getDate());
    const mesIdx = MONTHS_ES.indexOf(cleanVal(d?.fechaMes));
    const mesShort = mesIdx >= 0 ? MONTHS_SHORT_ES[mesIdx] : MONTHS_SHORT_ES[now.getMonth()];
    const anioFull = cleanVal(d?.fechaAnio) || String(now.getFullYear());
    const anioCorto = `0${anioFull.slice(-2)}`;
    return `${dia}.${mesShort}.${anioCorto}`;
  }

  function combinarAntecedentesDetenidoUpper(d) {
    const rawParts = [
      buildProntuarioText(d),
      buildAsetecText(d)
    ].filter(Boolean);

    const unique = [];
    rawParts.forEach((part) => {
      const cleaned = cleanVal(part).replace(/[,.]\s*$/, '').trim();
      if (!cleaned) return;
      const already = unique.some((u) => u === cleaned || u.includes(cleaned));
      if (!already) unique.push(cleaned);
    });
    return unique.join(', ');
  }

  function esFemeninoGuia(d) {
    const sexoSalud = cleanVal(saludEl?.sexo?.value);
    if (sexoSalud === 'FEMENINO') return true;
    if (sexoSalud === 'MASCULINO') return false;
    const ec = cleanVal(d?.estadoCivil);
    return ['SOLTERA', 'CASADA', 'DIVORCIADA', 'VIUDA', 'SEPARADA'].includes(ec);
  }

  function buildOtrosAntecedentesDetenido(d) {
    const isFem = esFemeninoGuia(d);
    const palabraDet = isFem ? 'DETENIDA' : 'DETENIDO';
    const lugarBase = cleanVal(d?.lugarDetencion).replace(/^EN\s+/i, '').replace(/[.,]\s*$/, '').trim();
    const comuna = cleanVal(d?.comuna).replace(/[.,]\s*$/, '').trim();
    let lugarCompleto = lugarBase;
    if (comuna && lugarCompleto && !lugarCompleto.includes(comuna)) {
      lugarCompleto = `${lugarCompleto}, ${comuna}`;
    } else if (!lugarCompleto && comuna) {
      lugarCompleto = comuna;
    }

    const oficial = cleanVal(d?.oficialAprehensor).replace(/[.,]\s*$/, '').trim();
    const delito = cleanVal(d?.detenidoPor).replace(/[.,]\s*$/, '').trim();
    const tribunal = cleanVal(d?.tribunal).replace(/[.,]\s*$/, '').trim();
    const ruc = cleanVal(d?.ruc);
    const rit = cleanVal(d?.rit);
    const rol = cleanVal(d?.rol);
    const fechaOrden = formatFechaOrdenCorta(d?.fechaOrden);

    const clausulas = [];
    if (lugarCompleto) {
      clausulas.push(`${palabraDet} EN ${lugarCompleto}`);
    }
    if (oficial) {
      const esPlural = /\s+Y\s+|,|\//.test(oficial);
      clausulas.push(esPlural
        ? `POR LOS OFICIALES DILIGENCIADORES ${oficial}`
        : `POR EL OFICIAL DILIGENCIADOR ${oficial}`);
    }
    if (delito) {
      clausulas.push(`POR MANTENER UNA OD. VIGENTE POR EL DELITO DE ${delito}`);
    }
    if (tribunal) {
      clausulas.push(`EMANADO POR EL ${tribunal}`);
    }

    const causaParts = [];
    if (ruc) causaParts.push(`RUC Nº: ${ruc}`);
    if (rit) causaParts.push(`RIT Nº: ${rit}`);
    if (rol) causaParts.push(`ROL Nº: ${rol}`);
    let causaStr = causaParts.length ? `EN CAUSA ${causaParts.join('   ')}` : '';
    if (fechaOrden) {
      causaStr = causaStr ? `${causaStr} DE FECHA, ${fechaOrden}` : `DE FECHA, ${fechaOrden}`;
    }
    if (causaStr) {
      clausulas.push(causaStr);
    }

    return clausulas.join(', ');
  }

  function generarReporteDetenido(customData = null) {
    const d = customData || getFormData();
    if (getTipoIngreso(d) !== 'DETENIDO') {
      return '';
    }

    const bloques = [];
    bloques.push('*UNIDAD:* BICRIM SAN JAVIER');
    bloques.push(`*FECHA DEL PROCEDIMIENTO:* *${formatearFechaReporteDetenido(d)}*`);
    bloques.push(`*COMUNA (S) DEL PROCEDIMIENTO:* ${cleanVal(d.comuna)}`);
    bloques.push(`*DELITO(S):* ${cleanVal(d.detenidoPor)}`);

    // MODUS OPERANDI: solo si se selecciona SI (si es NO desaparece)
    if (reporteDetenidoState.modusOperandi === 'SI') {
      const txt = cleanVal(document.getElementById('txtRepModusOperandi')?.value);
      bloques.push(txt ? `*MODUS OPERANDI:* ${txt}` : '*MODUS OPERANDI:*');
    }

    // VÍCTIMAS: solo si se selecciona SI (si es NO desaparece)
    if (reporteDetenidoState.victimas === 'SI') {
      const txt = cleanVal(document.getElementById('txtRepVictimas')?.value);
      bloques.push(txt ? `*VÍCTIMAS:*\n${txt}` : '*VÍCTIMAS:*');
    }

    // DETENIDOS (extraído desde la Guía)
    const nombre = cleanVal(d.nombresApellidos);
    const rut = formatRutValue(d.cedulaIdentidad);
    const nac = cleanVal(d.nacionalidad).replace(/^NACIONALIDAD\s+/i, '').trim();
    const edad = calcularEdadInforme(d);
    const antecedentes = combinarAntecedentesDetenidoUpper(d);

    const partesDet = [];
    if (nombre || rut) {
      partesDet.push('01');
      if (nombre) partesDet.push(nombre);
      if (rut) partesDet.push(/PASAPORTE/i.test(rut) ? rut : `C.I. ${rut}`);
      if (nac) partesDet.push(`NACIONALIDAD ${nac}`);
      if (edad) partesDet.push(`${edad} AÑOS`);
      if (antecedentes) partesDet.push(antecedentes);
    }
    bloques.push(`*DETENIDOS:*\n${partesDet.join(', ')}`);

    // LUGAR DE DETENCION
    const lugarRaw = cleanVal(d.lugarDetencion).replace(/[.,]\s*$/, '').trim();
    const comunaRaw = cleanVal(d.comuna).replace(/[.,]\s*$/, '').trim();
    let lugarDet = lugarRaw;
    if (comunaRaw && lugarDet && !lugarDet.includes(comunaRaw)) {
      lugarDet = `${lugarDet}, ${comunaRaw}`;
    } else if (!lugarDet && comunaRaw) {
      lugarDet = comunaRaw;
    }
    bloques.push(`*LUGAR DE DETENCION:* ${lugarDet ? `${lugarDet}.` : ''}`);

    // ESPECIES y/o DROGA INCAUTADAS: solo si se selecciona SI (si es NO desaparece)
    if (reporteDetenidoState.especiesDroga === 'SI') {
      const txt = cleanVal(document.getElementById('txtRepEspeciesDroga')?.value);
      bloques.push(txt ? `*ESPECIES y/o DROGA INCAUTADAS:* ${txt}` : '*ESPECIES y/o DROGA INCAUTADAS:*');
    }

    // ESTRUCTURA CRIMINAL: solo si se selecciona SI (si es NO desaparece)
    if (reporteDetenidoState.estructuraCriminal === 'SI') {
      const txt = cleanVal(document.getElementById('txtRepEstructuraCriminal')?.value);
      bloques.push(txt ? `*ESTRUCTURA CRIMINAL:* ${txt}` : '*ESTRUCTURA CRIMINAL:*');
    }

    // OTROS ANTECEDENTES
    bloques.push(`*OTROS ANTECEDENTES:*\n${buildOtrosAntecedentesDetenido(d)}`);

    return bloques.join('\n\n');
  }

  function updateWaReporteDetenidoPreview() {
    if (!waReporteDetenidoPreview) return;
    waReporteDetenidoPreview.value = generarReporteDetenido();
  }

  function setReporteDetenidoToggle(field, value, { focusInput = false } = {}) {
    const val = value === 'SI' ? 'SI' : 'NO';
    reporteDetenidoState[field] = val;

    const group = document.querySelector(`.rep-det-toggle[data-rep-field="${field}"]`);
    if (group) {
      group.querySelectorAll('button').forEach((btn) => {
        btn.classList.remove('active-si', 'active-no');
        if (btn.getAttribute('data-val') === val) {
          btn.classList.add(val === 'SI' ? 'active-si' : 'active-no');
        }
      });
    }

    const cfg = repDetFieldMap[field];
    if (cfg) {
      const wrap = document.getElementById(cfg.wrapId);
      const txt = document.getElementById(cfg.txtId);
      if (wrap) wrap.classList.toggle('hidden', val !== 'SI');
      if (val !== 'SI' && txt) {
        txt.value = '';
      } else if (val === 'SI' && focusInput && txt) {
        txt.focus();
      }
    }

    updateWaReporteDetenidoPreview();
  }

  function resetReporteDetenido() {
    Object.keys(repDetFieldMap).forEach((field) => {
      setReporteDetenidoToggle(field, 'NO', { focusInput: false });
    });
  }

  function openReporteDetenidoModal() {
    if (getTipoIngreso() !== 'DETENIDO') return;
    closeModal(shareModal);
    updateWaReporteDetenidoPreview();
    if (reporteDetenidoModal) {
      openModal(reporteDetenidoModal);
    } else {
      enviarReporteDetenidoWhatsApp();
    }
  }

  function enviarReporteDetenidoWhatsApp() {
    const data = getFormData();
    if (getTipoIngreso(data) !== 'DETENIDO') return;
    if (hasMeaningfulData(data)) {
      saveCurrentToHistory({ silent: true });
    }
    const mensaje = (waReporteDetenidoPreview && waReporteDetenidoPreview.value.trim())
      ? waReporteDetenidoPreview.value.trim()
      : generarReporteDetenido(data);
    if (!mensaje) return;
    closeModal(shareModal);
    closeModal(reporteDetenidoModal);
    closeModal(previewModal);
    const url = `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  async function copiarReporteDetenidoWhatsApp() {
    const mensaje = (waReporteDetenidoPreview && waReporteDetenidoPreview.value.trim())
      ? waReporteDetenidoPreview.value.trim()
      : generarReporteDetenido();
    if (!mensaje) return;
    const btn = document.getElementById('btnCopiarWhatsAppDetenido');
    try {
      await navigator.clipboard.writeText(mensaje);
    } catch (_) {
      const textarea = document.createElement('textarea');
      textarea.value = mensaje;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast('Reporte de Detenido copiado');
    if (btn) {
      const textoOriginal = btn.dataset.origLabel || btn.textContent;
      btn.dataset.origLabel = textoOriginal;
      btn.textContent = '✅ ¡Copiado!';
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.textContent = textoOriginal;
      }, 2000);
    }
  }

  function initReporteDetenidoInteractions() {
    document.querySelectorAll('.rep-det-toggle[data-rep-field]').forEach((group) => {
      const field = group.getAttribute('data-rep-field');
      group.querySelectorAll('button[data-val]').forEach((btn) => {
        btn.addEventListener('click', () => {
          setReporteDetenidoToggle(field, btn.getAttribute('data-val'), { focusInput: true });
        });
      });
    });

    Object.values(repDetFieldMap).forEach(({ txtId }) => {
      const el = document.getElementById(txtId);
      if (!el) return;
      el.addEventListener('input', (e) => {
        if (!e.isComposing) enforceUppercaseOnElement(el);
        updateWaReporteDetenidoPreview();
      });
      el.addEventListener('blur', () => {
        enforceUppercaseOnElement(el);
        updateWaReporteDetenidoPreview();
      });
    });
  }

  window.generarReporteDetenido = generarReporteDetenido;
  window.enviarReporteDetenidoWhatsApp = enviarReporteDetenidoWhatsApp;
  window.copiarReporteDetenidoWhatsApp = copiarReporteDetenidoWhatsApp;

  function printAsPdf() {
    const data = getFormData();
    renderPrintDocument(data);
    closeModal(shareModal);
    setTimeout(() => window.print(), 120);
  }

  async function openPreview() {
    const data = getFormData();
    previewTextContent.textContent = buildWhatsAppText(data);
    openModal(previewModal);

    const canvas = await renderOfficialDocumentCanvas(data);
    previewCanvasImg.src = canvas.toDataURL('image/png');
  }

  // ==================== MODALES Y PESTAÑAS ====================
  function openModal(modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.add('hidden');
    const anyOpen = [shareModal, informeArrestadoModal, reporteDetenidoModal, oficialesGuardiaModal, previewModal, historyModal, actasMenuModal, actaSigModal, photoCropModal, intimacionOverlay, actaOverlay, saludOverlay, vestimentaOverlay, entregaOverlay]
      .filter(Boolean)
      .some((m) => !m.classList.contains('hidden'));
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  function initModals() {
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        const targetId = el.getAttribute('data-close-modal');
        const modal = document.getElementById(targetId);
        if (modal) closeModal(modal);
      });
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        document.getElementById('previewDocPane').classList.toggle('active', tab === 'doc');
        document.getElementById('previewTextPane').classList.toggle('active', tab === 'text');
      });
    });
  }

  // ==================== PWA: SERVICE WORKER E INSTALACIÓN ====================
  function generateAppleTouchIcon() {
    try {
      const c = document.createElement('canvas');
      c.width = 180;
      c.height = 180;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#0b1f3a';
      ctx.fillRect(0, 0, 180, 180);
      ctx.strokeStyle = '#c8a24a';
      ctx.lineWidth = 6;
      ctx.strokeRect(10, 10, 160, 160);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 44px Arial, Helvetica, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('PDI', 90, 76);
      ctx.fillStyle = '#dfc06f';
      ctx.font = 'bold 20px Arial, Helvetica, sans-serif';
      ctx.fillText('SAN JAVIER', 90, 118);
      const link = document.getElementById('appleTouchIcon');
      if (link) link.href = c.toDataURL('image/png');
    } catch (_) {}
  }

  function initPwa() {
    generateAppleTouchIcon();

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      btnInstall.classList.remove('hidden');
    });

    btnInstall.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        showToast('Aplicación instalada en tu celular');
      }
      deferredInstallPrompt = null;
      btnInstall.classList.add('hidden');
    });

    window.addEventListener('appinstalled', () => {
      btnInstall.classList.add('hidden');
      showToast('App instalada correctamente');
    });
  }

  function resetAllActas() {
    // 1. Limpiar todas las firmas digitales de las 4 actas
    Object.keys(actaState.signatures).forEach((k) => {
      actaState.signatures[k] = '';
    });
    actaState.activeSigTarget = null;
    actaState.hasStroke = false;
    if (actaSigCtx && actaSigCanvas) {
      actaSigCtx.clearRect(0, 0, actaSigCanvas.width, actaSigCanvas.height);
    }

    // 2. Acta Virtual de Información de Derechos (en DETENIDO el Anexo Nº queda en blanco)
    actaState.consular = '';
    actaState.calidad = 'DETENIDO';
    if (actaOverlay) {
      actaOverlay.querySelectorAll('.acta-editable').forEach((el) => {
        el.textContent = '';
      });
    }
    renderActaConsular();

    // 2b. Acta Virtual Intimación de la Detención
    intimState.detenidoFirmaCustom = false;
    if (intimacionOverlay) {
      intimacionOverlay.querySelectorAll('.acta-editable').forEach((el) => {
        el.textContent = '';
      });
    }
    if (intimEl.unidadHeader) intimEl.unidadHeader.textContent = getUnitTitle();
    if (intimEl.ciudad) intimEl.ciudad.textContent = 'San Javier';
    setIntimDepState('select', '');
    setIntimFormaState('select', '');

    // 3. Acta Estado de Salud (en DETENIDO el Anexo Nº queda en blanco)
    saludState.calidad = 'DETENIDO';
    Object.keys(saludState.checks).forEach((k) => {
      saludState.checks[k] = '';
    });
    if (saludOverlay) {
      saludOverlay.querySelectorAll('.acta-editable').forEach((el) => {
        el.textContent = '';
      });
    }
    if (saludEl.comuna) saludEl.comuna.textContent = 'San Javier';
    if (saludEl.tipoDoc) saludEl.tipoDoc.value = 'CÉDULA DE IDENTIDAD';
    if (saludEl.sexo) saludEl.sexo.value = '';
    renderSaludChecks();

    // 4. Acta de Registro de Vestimentas (en DETENIDO el Anexo Nº queda en blanco)
    vestState.calidad = 'DETENIDO';
    Object.keys(vestState.checks).forEach((k) => {
      vestState.checks[k] = '';
    });
    if (vestimentaOverlay) {
      vestimentaOverlay.querySelectorAll('.acta-editable').forEach((el) => {
        el.textContent = '';
      });
    }
    if (vestEl.unidadHeader) vestEl.unidadHeader.textContent = getUnitTitle();
    if (vestEl.b1Ciudad) vestEl.b1Ciudad.textContent = 'SAN JAVIER';
    if (vestEl.b1Dependencias) vestEl.b1Dependencias.textContent = 'BICRIM SAN JAVIER';
    if (vestEl.b2CiudadLugar) vestEl.b2CiudadLugar.textContent = 'SAN JAVIER, BICRIM SAN JAVIER';
    renderVestDynamicWords();
    renderVestChecks();

    // 5. Acta Virtual de Entrega (campos, tabla de especies, casillas y foto carnet)
    entregaState.calidad = 'DETENIDO';
    entregaState.verificacion = 'toma';
    entregaState.leeEscribe = '';
    entregaState.photoDataUrl = '';
    entregaState.photoSourceImg = null;
    entregaState.photoCrop = { mode: 'cover', zoom: 1, offsetX: 0, offsetY: 0 };
    entregaState.recordId = null;
    entregaState.isHistoryPreview = false;
    entregaState.draftEspecies = normalizeEspeciesList([]);
    if (entregaPhotoInput) entregaPhotoInput.value = '';
    if (entregaOverlay) {
      entregaOverlay.querySelectorAll('.acta-editable').forEach((el) => {
        el.textContent = '';
      });
    }
    if (entregaEl.unidad) entregaEl.unidad.textContent = 'BICRIM SAN JAVIER';
    if (entregaEl.tipoDoc) entregaEl.tipoDoc.value = 'CÉDULA DE IDENTIDAD';
    if (entregaEl.sexo) entregaEl.sexo.value = '';
    renderEntregaChecks();
    renderEntregaPhoto();

    // Refrescar todas las vistas de firmas
    renderActaSignatures();

    // Limpiar opciones SI/NO del Reporte de Detenido
    resetReporteDetenido();

    // Limpiar puente temporal de actas
    try {
      localStorage.removeItem(ACTA_BRIDGE_STORAGE_KEY);
    } catch (_) {}
  }

  // ==================== EVENTOS PRINCIPALES ====================
  function bindEvents() {
    btnNow.addEventListener('click', () => {
      setCurrentDateTime(true);
      showToast('Fecha y hora actual aplicadas');
    });

    btnSaveHistory.addEventListener('click', () => {
      saveCurrentToHistory();
    });

    btnSaveFromHistory.addEventListener('click', () => {
      const rec = saveCurrentToHistory();
      if (rec) renderHistoryList();
    });

    btnImportJson?.addEventListener('click', () => {
      importJsonInput?.click();
    });

    importJsonInput?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) importJsonFromFile(f);
      e.target.value = '';
    });

    btnExportAllJson?.addEventListener('click', () => {
      exportAllHistoryJson();
    });

    btnHistory.addEventListener('click', () => {
      renderHistoryList();
      openModal(historyModal);
    });

    historyList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const id = btn.getAttribute('data-id');
      if (action === 'load') loadHistoryRecord(id);
      else if (action === 'acta') openHistoryRecordActa(id);
      else if (action === 'wa') shareHistoryRecordWa(id);
      else if (action === 'pdf') shareHistoryRecordPdf(id);
      else if (action === 'json') shareHistoryRecordJson(id);
      else if (action === 'delete') deleteHistoryRecord(id);
    });

    btnClear.addEventListener('click', () => {
      const ok = window.confirm('¿Deseas limpiar todos los campos y firmas de la guía y de todas las actas para iniciar una nueva guía?');
      if (!ok) return;
      activeRecordId = null;
      form.reset();
      tipoIngresoEl.value = 'DETENIDO';
      renderOficialGuardiaSelect(getDefaultOficialGuardiaLabel());
      const destEl = document.getElementById('destinoTraslado');
      if (destEl) destEl.value = '';
      const destOtroEl = document.getElementById('destinoTrasladoOtro');
      if (destOtroEl) destOtroEl.value = '';
      const antInfEl = document.getElementById('antecedentesInforme');
      if (antInfEl) antInfEl.value = '';
      syncTipoIngresoUI();
      syncProntuarioUI(false);
      syncAsetecUI(false);
      syncAllSelectOtroUI();
      clearSignature();
      resetAllActas();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      setCurrentDateTime(true);
      showToast('Nueva guía y actas limpias');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    btnClearSig.addEventListener('click', () => {
      clearSignature();
      showToast('Firma borrada');
    });

    btnPreview.addEventListener('click', openPreview);
    if (btnActasMenu) btnActasMenu.addEventListener('click', () => openActasMenu());
    btnWhatsAppMenu.addEventListener('click', () => openModal(shareModal));
    btnPreviewWa.addEventListener('click', () => openModal(shareModal));

    btnSharePdfModal.addEventListener('click', () => sharePdfToWhatsApp());
    btnShareImage.addEventListener('click', shareOfficialImage);
    btnDownloadPdf.addEventListener('click', downloadOfficialPdf);
    if (btnSendWaInformeModal) btnSendWaInformeModal.addEventListener('click', openInformeArrestadoModal);
    if (btnSendWaReporteDetenidoModal) btnSendWaReporteDetenidoModal.addEventListener('click', openReporteDetenidoModal);
    btnSendWaText.addEventListener('click', sendWhatsAppText);
    btnCopyText.addEventListener('click', copyWhatsAppText);
    btnPrintPdf.addEventListener('click', printAsPdf);

    window.addEventListener('beforeprint', () => {
      if (intimacionOverlay && !intimacionOverlay.classList.contains('hidden')) {
        document.body.classList.remove('printing-acta', 'printing-salud', 'printing-entrega', 'printing-vestimenta');
        document.body.classList.add('printing-intimacion');
      } else if (vestimentaOverlay && !vestimentaOverlay.classList.contains('hidden')) {
        document.body.classList.remove('printing-intimacion', 'printing-acta', 'printing-salud', 'printing-entrega');
        document.body.classList.add('printing-vestimenta');
      } else if (entregaOverlay && !entregaOverlay.classList.contains('hidden')) {
        document.body.classList.remove('printing-intimacion', 'printing-acta', 'printing-salud', 'printing-vestimenta');
        document.body.classList.add('printing-entrega');
      } else if (saludOverlay && !saludOverlay.classList.contains('hidden')) {
        document.body.classList.remove('printing-intimacion', 'printing-acta', 'printing-entrega', 'printing-vestimenta');
        document.body.classList.add('printing-salud');
      } else if (actaOverlay && !actaOverlay.classList.contains('hidden')) {
        document.body.classList.remove('printing-intimacion', 'printing-salud', 'printing-entrega', 'printing-vestimenta');
        document.body.classList.add('printing-acta');
      } else {
        document.body.classList.remove('printing-intimacion', 'printing-acta', 'printing-salud', 'printing-entrega', 'printing-vestimenta');
        renderPrintDocument(getFormData());
      }
    });
  }

  // ==================== INICIALIZACIÓN ====================
  initBrandUnitEditor();
  initOficialesGuardiaManager();
  initSignaturePad();
  bindUppercaseAndSave();
  loadFormFromStorage();
  updateWaInformePreview();
  syncHistoryToActaBridge(getHistory());
  updateHistoryBadge();
  initModals();
  initReporteDetenidoInteractions();
  initIntimacionInteractions();
  initActaInteractions();
  initSaludInteractions();
  initVestimentaInteractions();
  initEntregaInteractions();
  bindEvents();
  initPwa();
})();
