import React, { useMemo, useState, useCallback, useEffect } from "react";
import "../styles/playground.css";

import BackToTop from "./BackToTop";
import LoadingOverlay from "./LoadingOverlay";
import UserNotifications from "./UserNotifications";
import Modal from "./Modal";
import ErrorBoundary from "./ErrorBoundary";

import Breadcrumbs from "./Breadcrumbs";
import SearchFilters from "./SearchFilters";
import SearchResults from "./SearchResults";
import Pagination from "./Pagination";

import Profile from "./Profile";
import UserAvatar from "./UserAvatar";
import UserGreeting from "./UserGreeting";
import UserMenu from "./UserMenu";
import UserDropdown from "./UserDropdown";
import ThemeToggle from "./ThemeToggle";
import UserSettings from "./UserSettings";
import UserProfileForm from "./UserProfileForm";
import Login from "./Login";
import Register from "./Register";
import ImageCarousel from "./ImageCarousel";
import MapView from "./MapView";
import FileUploader from "./FileUploader";
import SpinnerSmall from "./SpinnerSmall";
import Loader from "./Loader";
import NavLink from "./NavLink";
import DatePicker from "./DatePicker";
import TextArea from "./TextArea";
import Sidebar from "./Sidebar";
import ContactForm from "./ContactForm";
import FooterLinks from "./FooterLinks";
import ErrorDisplay from "./ErrorDisplay";
import ErrorFallback from "./ErrorFallback";
import Notification from "./Notification";
import Toast from "./Toast";

/**
 * Playground con:
 * - Modo demo por defecto y “Habilitar todo”.
 * - Persistencia (modo, toggles, zona, lista grande).
 * - Virtualización activable en SearchResults (useVirtual).
 * - Medición simple de render y ErrorBoundary en Búsqueda.
 */

const LS_KEYS = {
  modo: "pg_modo",
  toggles: "pg_toggles_v1",
  zona: "pg_zona",
  listaGrande: "pg_lista_grande"
};

const safeJSON = {
  get: (k, fallback) => {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  }
};

export default function Playground() {
  // Modo visual
  const [modo, setModo] = useState(() => safeJSON.get(LS_KEYS.modo, "normal"));

  // Overlays / notificaciones
  const [showModal, setShowModal] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Toggles (modo demo por defecto)
  const init = safeJSON.get(LS_KEYS.toggles, {});
  const [showEstado, setShowEstado]     = useState(init.estado  ?? true);
  const [showUsuario, setShowUsuario]   = useState(init.usuario ?? true);
  const [showAuth, setShowAuth]         = useState(init.auth    ?? false);
  const [showBusqueda, setShowBusqueda] = useState(init.busqueda?? true);
  const [showMedia, setShowMedia]       = useState(init.media   ?? false);
  const [showUI, setShowUI]             = useState(init.ui      ?? false);
  const [showLayout, setShowLayout]     = useState(init.layout  ?? false);

  // Persistencia de modo y toggles
  useEffect(() => {
    const t = setTimeout(() => safeJSON.set(LS_KEYS.modo, modo), 120);
    return () => clearTimeout(t);
  }, [modo]);

  useEffect(() => {
    safeJSON.set(LS_KEYS.toggles, {
      estado: showEstado,
      usuario: showUsuario,
      auth: showAuth,
      busqueda: showBusqueda,
      media: showMedia,
      ui: showUI,
      layout: showLayout
    });
  }, [showEstado, showUsuario, showAuth, showBusqueda, showMedia, showUI, showLayout]);

  // Medición simple de render (registro en consola)
  useEffect(() => {
    const start = performance.now();
    const t = setTimeout(() => {
      const end = performance.now();
      console.log(`[Playground] Render ${(end - start).toFixed(1)}ms`, {
        modo, showEstado, showUsuario, showAuth, showBusqueda, showMedia, showUI, showLayout
      });
    }, 0);
    return () => clearTimeout(t);
  }, [modo, showEstado, showUsuario, showAuth, showBusqueda, showMedia, showUI, showLayout]);

  // Montaje diferido para secciones pesadas
  const [allowHeavy, setAllowHeavy] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAllowHeavy(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Datos demo
  const zonas = useMemo(() => [
    "Suba","Chapinero","Teusaquillo","Usaquén","Kennedy","Engativá","Usme","Chía","Soacha","+7 zonas más"
  ], []);

  const publicaciones = useMemo(() => ([
    { _id:"1", titulo:"Habitación cómoda", precio:500000, tipo:"Habitación", zona:"Chapinero", descripcion:"Cerca al metro.", fotos:[], contacto:{ telefono:"3001111111", email:"ana@x.com", nombre:"Ana" }, destacado:true },
    { _id:"2", titulo:"Apartamento 2H", precio:1500000, tipo:"Apartamento", zona:"Teusaquillo", descripcion:"Remodelado y bien ubicado.", fotos:[], contacto:{ telefono:"3002222222", email:"bruno@x.com", nombre:"Bruno" }, destacado:false },
    { _id:"3", titulo:"Estudio amoblado", precio:1200000, tipo:"Estudio", zona:"Usaquén", descripcion:"Servicios incluidos.", fotos:[], contacto:{ telefono:"3003333333", email:"carla@x.com", nombre:"Carla" }, destacado:false },
    { _id:"4", titulo:"Cuarto universitario", precio:450000, tipo:"Habitación", zona:"Suba", descripcion:"Ambiente tranquilo.", fotos:[], contacto:{ telefono:"3004444444", email:"diego@x.com", nombre:"Diego" }, destacado:false },
  ]), []);

  // Dataset grande para virtualización
  const publicacionesGrandes = useMemo(() => {
    const out = [];
    for (let i = 0; i < 300; i++) {
      const b = publicaciones[i % publicaciones.length];
      out.push({ ...b, _id: String(i + 1), titulo: `${b.titulo} #${i + 1}`, precio: b.precio + (i % 7) * 10000 });
    }
    return out;
  }, [publicaciones]);

  // Filtro de zona persistente y carga simulada
  const [zonaSel, setZonaSel] = useState(() => safeJSON.get(LS_KEYS.zona, ""));
  useEffect(() => { safeJSON.set(LS_KEYS.zona, zonaSel); }, [zonaSel]);
  const [loadingResults, setLoadingResults] = useState(false);
  useEffect(() => {
    setLoadingResults(true);
    const t = setTimeout(() => setLoadingResults(false), 600);
    return () => clearTimeout(t);
  }, [zonaSel]);

  // Toggle lista grande persistente (activa virtualización)
  const [listaGrande, setListaGrande] = useState(() => safeJSON.get(LS_KEYS.listaGrande, false));
  useEffect(() => { safeJSON.set(LS_KEYS.listaGrande, listaGrande); }, [listaGrande]);

  // Notificaciones
  const addNotification = useCallback(() => {
    const id = (typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now());
    setNotifications(prev => [...prev, { id, message: "Notificación de ejemplo" }]);
  }, []);
  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  // Clases contenedor
  const contClasses = useMemo(
    () => ["playground", modo === "compacto" ? "compacto" : "", modo === "ancho" ? "ancho" : ""].filter(Boolean).join(" "),
    [modo]
  );

  return (
    <div className={contClasses}>
      {/* Header sticky */}
      <div className="pg-sticky">
        <header className="d-flex align-items-center justify-content-between flex-wrap" style={{ gap: 12 }}>
          <div>
            <h1 className="mb-1">Playground de Componentes</h1>
            <p className="text-muted">Modo demo por defecto, virtualización y persistencia.</p>
          </div>
          <div className="d-flex align-items-center gap-2">
            <label className="text-muted" htmlFor="modo">Modo:</label>
            <select
              id="modo"
              className="form-select"
              value={modo}
              onChange={(e) => setModo(e.target.value)}
              style={{ minWidth: 150 }}
              aria-label="Cambiar modo de visualización"
            >
              <option value="normal">Normal</option>
              <option value="compacto">Compacto</option>
              <option value="ancho">Ancho</option>
            </select>
          </div>
        </header>

        {/* Acciones */}
        <div className="pg-toolbar">
          <button className="btn btn-primary" aria-label="Abrir modal" onClick={() => setShowModal(true)}>Abrir Modal</button>
          <button className="btn btn-secondary" aria-label="Mostrar u ocultar overlay" onClick={() => setShowOverlay(v => !v)}>
            {showOverlay ? "Ocultar Overlay" : "Mostrar Overlay"}
          </button>
          <button className="btn btn-success" aria-label="Añadir notificación" onClick={addNotification}>Añadir Notificación</button>
        </div>

        {/* Toggles secciones y modos rápidos */}
        <div className="playground-controls">
          <span className="label">Secciones:</span>
          <button className="btn" onClick={() => setShowEstado(v=>!v)}>{showEstado ? "Ocultar" : "Mostrar"} Estado</button>
          <button className="btn" onClick={() => setShowUsuario(v=>!v)}>{showUsuario ? "Ocultar" : "Mostrar"} Usuario</button>
          <button className="btn" onClick={() => setShowAuth(v=>!v)}>{showAuth ? "Ocultar" : "Mostrar"} Auth</button>
          <button className="btn" onClick={() => setShowBusqueda(v=>!v)}>{showBusqueda ? "Ocultar" : "Mostrar"} Búsqueda</button>
          <button className="btn" onClick={() => setShowMedia(v=>!v)}>{showMedia ? "Ocultar" : "Mostrar"} Media</button>
          <button className="btn" onClick={() => setShowUI(v=>!v)}>{showUI ? "Ocultar" : "Mostrar"} UI</button>
          <button className="btn" onClick={() => setShowLayout(v=>!v)}>{showLayout ? "Ocultar" : "Mostrar"} Layout</button>

          {/* Modos masivos */}
          <button
            className="btn"
            onClick={() => {
              setShowEstado(true);
              setShowUsuario(true);
              setShowAuth(true);
              setShowBusqueda(true);
              setShowMedia(true);
              setShowUI(true);
              setShowLayout(true);
            }}
          >
            Habilitar todo
          </button>

          <button
            className="btn"
            onClick={() => {
              setShowEstado(true);
              setShowUsuario(true);
              setShowAuth(false);
              setShowBusqueda(true);
              setShowMedia(false);
              setShowUI(false);
              setShowLayout(false);
            }}
          >
            Modo demo
          </button>

          {/* Lista grande (virtualización) visible solo si Búsqueda está activa */}
          {showBusqueda && (
            <button
              className="btn"
              onClick={() => setListaGrande(v => !v)}
              aria-label="Alternar lista grande"
            >
              {listaGrande ? "Usar lista pequeña" : "Usar lista grande"}
            </button>
          )}
        </div>
      </div>

      {/* Overlays / utilidades */}
      {showOverlay && <LoadingOverlay />}
      <UserNotifications notifications={notifications} onRemove={removeNotification} />
      <BackToTop />

      {/* Estado y Mensajes */}
      {showEstado && (
        <section>
          <h2 className="h5 mb-3">Estado y Mensajes</h2>
          <div className="mb-2"><ErrorDisplay message="¡Ocurrió un error!" /></div>
          <div className="mb-2"><ErrorFallback message="Mensaje de error de ejemplo" /></div>
          <div className="mb-2"><Notification message="Notification ejemplo" onClose={() => {}} /></div>
          <div className="mb-2"><Toast message="Este es un toast" /></div>
        </section>
      )}

      {/* Usuario */}
      {showUsuario && (
        <section>
          <h2 className="h5 mb-3">Usuario</h2>
          <Profile user={{ name:"Ana", email:"ana@example.com", phone:"3123456789" }} />
          <div className="d-flex align-items-center gap-3 my-3 flex-wrap">
            <UserAvatar url="https://placekitten.com/60/60" />
            <UserGreeting userName="Usuario" />
            <UserMenu />
            <UserDropdown />
            <ThemeToggle />
          </div>
          <UserSettings />
          <div className="mt-3">
            <UserProfileForm
              user={{ nombre:"Ana", email:"ana@example.com", telefono:"3123456789" }}
              onSave={(data) => alert(`Guardado: ${JSON.stringify(data)}`)}
            />
          </div>
        </section>
      )}

      {/* Autenticación */}
      {showAuth && (
        <section>
          <h2 className="h5 mb-3">Autenticación</h2>
          <div className="pg-row">
            <div className="pg-col-6"><Login /></div>
            <div className="pg-col-6"><Register /></div>
          </div>
        </section>
      )}

      {/* Búsqueda (ErrorBoundary + virtualización) */}
      {showBusqueda && (
        <ErrorBoundary>
          <section>
            <h2 className="h5 mb-3">Búsqueda y Listados</h2>
            <Breadcrumbs items={zonas.map(z => ({ nombre: z, url: "#" }))} />
            <SearchFilters zonas={zonas} onZonaChange={(z) => setZonaSel(z)} />
            <SearchResults
              results={listaGrande ? publicacionesGrandes : publicaciones}
              isLoading={loadingResults}
              useVirtual={listaGrande}
            />
            <div className="my-3">
              <Pagination currentPage={1} totalPages={5} onPageChange={(p) => alert(`Página ${p}`)} />
            </div>
          </section>
        </ErrorBoundary>
      )}

      {/* Multimedia y Mapa (diferido) */}
      {showMedia && allowHeavy && (
        <section>
          <h2 className="h5 mb-3">Multimedia y Mapa</h2>
          <ImageCarousel images={["https://placekitten.com/900/300","https://placekitten.com/880/300"]} />
          <div className="my-3"><MapView latitude={4.7} longitude={-74.1} /></div>
          <FileUploader onFileSelect={file => alert(`Archivo: ${file.name}`)} />
        </section>
      )}

      {/* UI Básica */}
      {showUI && (
        <section>
          <h2 className="h5 mb-3">UI Básica</h2>
          <div className="d-flex align-items-center flex-wrap gap-3">
            <SpinnerSmall />
            <Loader />
            <NavLink to="#" active={true}>Enlace activo</NavLink>
            <DatePicker value="" onChange={() => {}} />
            <TextArea label="Descripción" value="Texto inicial" onChange={() => {}} />
          </div>
        </section>
      )}

      {/* Layout */}
      {showLayout && (
        <section>
          <h2 className="h5 mb-3">Layout</h2>
          <div className="d-flex gap-3">
            <Sidebar />
            <div className="flex-fill"><ContactForm /></div>
          </div>
          <div className="mt-3">
            <FooterLinks links={[{ href:"#", label:"Inicio" }, { href:"#", label:"Contacto" }]} />
          </div>
        </section>
      )}

      {/* Modal controlado */}
      {showModal && (
        <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
          <h3 className="h5">Contenido del modal</h3>
          <p>Texto de ejemplo dentro del modal.</p>
        </Modal>
      )}
    </div>
  );
}
