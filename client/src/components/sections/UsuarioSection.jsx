import React from "react";
import Profile from "../Profile";
import UserAvatar from "../UserAvatar";
import UserGreeting from "../UserGreeting";
import UserMenu from "../UserMenu";
import UserDropdown from "../UserDropdown";
import ThemeToggle from "../ThemeToggle";
import UserSettings from "../UserSettings";
import UserProfileForm from "../UserProfileForm";

/**
 * Sección: Usuario
 * Props:
 * - user: datos del usuario
 * - onSave: callback para guardar
 */
export default function UsuarioSection({ user, onSave }) {
  return (
    <section>
      <h2 className="h5 mb-3">Usuario</h2>
      <Profile user={user} />
      <div className="d-flex align-items-center gap-3 my-3 flex-wrap">
        <UserAvatar url="https://placekitten.com/60/60" />
        <UserGreeting userName={user.nombre || "Usuario"} />
        <UserMenu />
        <UserDropdown />
        <ThemeToggle />
      </div>
      <UserSettings />
      <div className="mt-3">
        <UserProfileForm user={user} onSave={onSave} />
      </div>
    </section>
  );
}
