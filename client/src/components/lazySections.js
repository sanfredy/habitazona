/**
 * Cargas perezosas por sección del Playground.
 * Ventaja: el bundle inicial se reduce y cada bloque se baja bajo demanda.
 */
import React from "react";

export const EstadoSectionLazy  = React.lazy(() => import("./sections/EstadoSection"));
export const UsuarioSectionLazy = React.lazy(() => import("./sections/UsuarioSection"));
export const AuthSectionLazy    = React.lazy(() => import("./sections/AuthSection"));
export const BusquedaSectionLazy= React.lazy(() => import("./sections/BusquedaSection"));
export const MediaSectionLazy   = React.lazy(() => import("./sections/MediaSection"));
export const UIBasicaSectionLazy= React.lazy(() => import("./sections/UIBasicaSection"));
export const LayoutSectionLazy  = React.lazy(() => import("./sections/LayoutSection"));
