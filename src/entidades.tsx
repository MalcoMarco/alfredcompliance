import React from "react";

const COUNTRY_FOLDERS = [
  { name: "Argentina", link: "https://drive.google.com/drive/folders/1420cJ8FCCJ-kFjKYDEjCttLZiqFKtBhN" },
  { name: "USA", link: "https://drive.google.com/drive/folders/1eDOeszJZYb_xZnfMsD-1hYbTbZbycWNw" },
  { name: "Brasil", link: "https://drive.google.com/drive/folders/1rCGz0M8XtooJZd7JaOJr8_fP6xmQ-EGc" },
  { name: "Perú", link: "https://drive.google.com/drive/folders/1JtUNnMuS16C5Ic3pM08NZeoKMFOh5UZv" },
  { name: "Rep Dominicana", link: "https://drive.google.com/drive/folders/1kU-vNgHeMtXHSW1bHhFEH4xyxkyk46my" },
  { name: "México", link: "https://drive.google.com/drive/folders/1V4RX8zeHK2RspFYZ2K4I60zsLr1NeEeh" },
  { name: "Colombia", link: "https://drive.google.com/drive/folders/1Uh9G0SLOh_VkTS2oV-eEqLbobwaCgyTj" },
  { name: "Salvador", link: "https://drive.google.com/drive/folders/1RQf21IfCjv9bZ4L0hFDsc886zQ0vfopF" },
];

export function CountryManuals() {
  return (
    <div className="rounded-2xl border bg-white p-5">
      <h3 className="text-lg font-semibold">Carpetas por País</h3>
      <p className="text-sm text-gray-500 mb-3">Accede a los manuales y políticas organizados por jurisdicción</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {COUNTRY_FOLDERS.map((c) => (
          <a
            key={c.name}
            href={c.link}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border p-4 hover:shadow-md transition bg-gray-50 flex items-center justify-between"
          >
            <span className="font-medium">{c.name}</span>
            <span className="text-indigo-600 text-sm font-semibold">Abrir →</span>
          </a>
        ))}
      </div>
    </div>
  );
}
