import imgLogo from "../assets/logo.jpg";

export function Logo() {
  return (
    <a href="#" className="flex items-center">
      <img
        src={imgLogo}
        alt="Nearcar"
        className="h-10 w-auto object-contain"
      />
    </a>
  );
}

