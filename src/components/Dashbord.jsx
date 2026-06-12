// src/components/Dashbord.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import {
  RefreshCcw,
  Navigation,
  Plus,
  Minus,
  Phone,
  ArrowRight,
  BadgeCheck,
  LayoutGrid,
  Calendar,
  Map,
  FolderKanban,
  Users,
  FileText,
  MapPin,
  Zap,
} from "lucide-react";
import "leaflet/dist/leaflet.css";
import "../styles/Dashbord.css";

// ✅ Supabase
import { supabase } from "../supabaseClient";

import { Calender, Reservation, Factures, Tableaudebord, Covoitures } from "./";

export default function Dashbord() {
  const [activeTab, setActiveTab] = useState("Tableau de bord");
  const mapRef = useRef(null);

  // ✅ Trips from DB
  const [dbTrips, setDbTrips] = useState([]);
  const [loadingTrips, setLoadingTrips] = useState(false);
  const [tripsError, setTripsError] = useState("");
  const navigate = useNavigate();

  const fetchTrips = async () => {
    setLoadingTrips(true);
    setTripsError("");

    const { data, error } = await supabase
      .from("trajets")
      .select(`
        id_trajet,
        depart,
        destination,
        date_heure,
        heure_arrivee,
        prix,
        seats_left,
        statut,
        users:id_conducteur (
          id, nom, prenom, photo, is_verified, rating
        ),
        voitures:id_voiture (
          id_voiture, marque, modele, couleur, type_carburant
        )
      `)
      .eq("statut", "disponible")
      .gt("seats_left", 0)
      .order("date_heure", { ascending: true });

    if (error) {
      setTripsError(error.message);
      setDbTrips([]);
    } else {
      setDbTrips(data || []);
    }

    setLoadingTrips(false);
  };

  // ✅ Fetch trips when tab is Trajets
  useEffect(() => {
    if (activeTab === "Trajets") {
      fetchTrips();
    }
  }, [activeTab]);

  // ✅ Leaflet map effect (unchanged design)
  useEffect(() => {
    if (activeTab !== "Trajets") {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      return;
    }
    if (mapRef.current && mapRef.current._leaflet_id) return;

    const map = L.map("map", {
      zoomControl: false,
      attributionControl: false,
    }).setView([48.8566, 2.3522], 13);

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        maxZoom: 20,
        subdomains: "abcd",
      }
    ).addTo(map);

    const startIcon = L.divIcon({
      className: "custom-div-icon",
      html: `<div style="background-color: #FACC15; width: 16px; height: 16px; border-radius: 50%; border: 3px solid #000; box-shadow: 0 0 0 2px #FACC15;"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    const endIcon = L.divIcon({
      className: "custom-div-icon marker-pulse",
      html: `<div style="position: relative;">
               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#FACC15" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3" fill="#000"/></svg>
             </div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });

    const routePoints = [
      [48.8466, 2.3622],
      [48.85, 2.36],
      [48.854, 2.355],
      [48.8566, 2.3522],
      [48.86, 2.3488],
    ];

    const polyline = L.polyline(routePoints, {
      color: "#FACC15",
      weight: 5,
      opacity: 0.9,
      lineJoin: "round",
      lineCap: "round",
    }).addTo(map);

    map.fitBounds(polyline.getBounds(), { padding: [100, 100] });

    L.marker(routePoints[0], { icon: startIcon }).addTo(map);
    L.marker(routePoints[routePoints.length - 1], { icon: endIcon }).addTo(map);

    L.popup({
      closeButton: false,
      className: "custom-popup",
      offset: [0, -10],
    })
      .setLatLng([48.85, 2.36])
      .setContent(
        '<span class="font-bold text-xs bg-white text-slate-900 px-2 py-1 rounded-md shadow-sm">12 min</span>'
      )
      .openOn(map);

    L.popup({
      closeButton: false,
      className: "custom-popup",
      offset: [0, -10],
    })
      .setLatLng([48.8566, 2.3522])
      .setContent(
        '<span class="font-bold text-xs bg-white text-slate-900 px-2 py-1 rounded-md shadow-sm">9 min</span>'
      )
      .openOn(map);

    mapRef.current = map;
    return () => {
      if (map) map.remove();
      mapRef.current = null;
    };
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-100 h-screen sticky top-0">
        <div className="p-6 pb-8">
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center text-[#6C5CE7]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-7 h-7 stroke-[1.5] fill-none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
                <path d="M7 14h.01" />
                <path d="M17 14h.01" />
                <rect width="18" height="8" x="3" y="10" rx="2" />
                <path d="M5 18v2" />
                <path d="M19 18v2" />
              </svg>
              <div className="absolute -right-1 -top-1 w-2 h-2 bg-[#6C5CE7] rounded-full border-2 border-white" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-slate-900">
              nearcar
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 space-y-8 pb-6">
          <div>
            <h3 className="px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Principal
            </h3>
            <nav className="space-y-1">
              {[
                { label: "Tableau de bord", Icon: LayoutGrid },
                { label: "Calendrier", Icon: Calendar },
                { label: "Trajets", Icon: Map },
                { label: "Réservations", Icon: FolderKanban },
                { label: "Covoitureurs", Icon: Users },
                { label: "Factures", Icon: FileText },
              ].map(({ label, Icon }) => (
                <span
                  key={label}
                  onClick={() => setActiveTab(label)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 hover:cursor-pointer  rounded-xl transition-colors ${
                    activeTab === label
                      ? "bg-white/5 text-[#6C5CE7]"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                  <span className="text-sm font-medium">{label}</span>
                </span>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Favoris
            </h3>
            <nav className="space-y-1">
              {[
                { label: "Trajet La Rochelle", dot: "bg-[#6C5CE7]" },
                { label: "Paris Hebdo", dot: "bg-pink-500" },
              ].map((fav) => (
                <div
                  key={fav.label}
                  className="flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-slate-900 rounded-xl transition-colors"
                >
                  <div className={`w-2 h-2 rounded-full ${fav.dot}`} />
                  <span className="text-sm font-medium">{fav.label}</span>
                </div>
              ))}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
              alt="Sophia"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                Sophia Williams
              </p>
              <p className="text-xs text-slate-400 truncate">
                sophia@nearcar.fr
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-h-screen flex flex-col">
        {activeTab === "Tableau de bord" ? (
          <Tableaudebord />
        ) : activeTab === "Trajets" ? (
          <>
            <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <h1 className="text-lg font-semibold tracking-tight text-slate-900 flex items-center gap-2">
                  Trajets Disponibles
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-xs text-slate-500 font-medium">
                    {loadingTrips ? "…" : dbTrips.length}
                  </span>
                </h1>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-100 text-sm text-slate-600">
                  <MapPin className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
                  Paris, FR
                </div>
                <button onClick={() => navigate("/proposer-trajet")} className="flex items-center gap-2 px-4 py-2 bg-[#6C5CE7] hover:bg-[#5a4bd1] text-white text-sm font-medium rounded-lg transition-colors shadow-md shadow-indigo-200">
                    <Plus className="w-4 h-4" strokeWidth={1.5} />
                    Proposer un trajet
                </button>

              </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
              {/* Left column */}
              <section className="w-full max-w-[420px] bg-white border-r border-slate-100 flex flex-col">
                <div className="p-5 border-b border-slate-100 space-y-4">
                  <div className="flex items-center gap-2 p-1 bg-slate-50 rounded-xl border border-slate-100">
                    <button className="flex-1 py-1.5 px-3 text-sm font-medium bg-white text-slate-900 shadow-sm rounded-lg">
                      Passager
                    </button>
                    <button className="flex-1 py-1.5 px-3 text-sm font-medium bg-white text-slate-900 shadow-sm rounded-lg">
                      Conducteur
                    </button>
                  </div>

                  <div className="space-y-3 relative">
                    <div className="absolute left-[19px] top-[18px] bottom-[18px] w-0.5 bg-slate-200 border-l border-dashed border-slate-300" />
                    {[
                      {
                        placeholder: "Départ",
                        value: "Gare de Lyon, Paris",
                        dot: "ring-slate-300 bg-white",
                      },
                      {
                        placeholder: "Destination",
                        value: "",
                        dot: "ring-slate-900 bg-slate-900",
                      },
                    ].map((field, idx) => (
                      <div key={idx} className="relative group">
                        <div
                          className={`absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-[3px] border-white ring-1 ${field.dot} z-10`}
                        />
                        <input
                          type="text"
                          defaultValue={field.value}
                          placeholder={field.placeholder}
                          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] transition-all"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 py-2.5 border border-slate-200 rounded-xl flex items-center justify-center gap-2 text-sm font-medium bg-white text-slate-900 shadow-sm">
                      <Calendar
                        className="w-4 h-4 text-slate-400"
                        strokeWidth={1.5}
                      />
                      Aujourd'hui
                    </button>
                    <button className="flex-1 py-2.5 border border-slate-200 rounded-xl flex items-center justify-center gap-2 text-sm font-medium bg-white text-slate-900 shadow-sm">
                      <Users
                        className="w-4 h-4 text-slate-400"
                        strokeWidth={1.5}
                      />
                      1 passager
                    </button>
                  </div>
                </div>

                <div className="px-5 py-3 border-b border-slate-100 flex gap-4 overflow-x-auto no-scrollbar">
                  {["Tout voir", "Moins de 10€", "Détour court", "Femmes seulement"].map(
                    (chip, i) => (
                      <button
                        key={chip}
                        className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                          i === 0
                            ? "font-semibold text-[#6C5CE7] bg-[#6C5CE7]/5"
                            : "font-medium text-slate-900 bg-white"
                        }`}
                      >
                        {chip}
                      </button>
                    )
                  )}
                </div>

                {/* ✅ LIST FROM DB (design kept) */}
                <div className="flex-1 overflow-y-auto bg-slate-50/50 p-4 space-y-4 no-scrollbar">
                  {loadingTrips ? (
                    <div className="p-2 text-slate-500 text-sm">
                      Chargement des trajets...
                    </div>
                  ) : tripsError ? (
                    <div className="p-2 text-red-500 text-sm">
                      Erreur: {tripsError}
                    </div>
                  ) : dbTrips.length === 0 ? (
                    <div className="p-2 text-slate-500 text-sm">
                      Aucun trajet disponible.
                    </div>
                  ) : (
                    dbTrips.map((t) => {
                      const driver = t.users
                        ? `${t.users.prenom ?? ""} ${t.users.nom ?? ""}`.trim()
                        : "Conducteur";
                      const car = t.voitures
                        ? `${t.voitures.marque ?? ""} ${t.voitures.modele ?? ""} • ${
                            t.voitures.type_carburant ?? ""
                          }`.trim()
                        : "";
                      const avatar = t.users?.photo || "https://via.placeholder.com/80";
                      const price =
                        t.prix != null ? `${Number(t.prix).toFixed(2)}€` : "—";
                      const departTime = t.date_heure
                        ? new Date(t.date_heure).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "";
                      const arriveTime = t.heure_arrivee
                        ? String(t.heure_arrivee).slice(0, 5)
                        : "";

                      return (
                        <article
                          key={t.id_trajet}
                          className="bg-white p-4 rounded-2xl border transition-all cursor-pointer border-slate-100 hover:border-[#6C5CE7]/30 hover:shadow-sm opacity-90 hover:opacity-100"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={avatar}
                                alt={driver}
                                className="w-12 h-12 rounded-full object-cover"
                              />
                              <div>
                                <h4 className="text-sm font-semibold text-slate-900">
                                  {driver} {t.users?.is_verified ? "✅" : ""}
                                </h4>
                                <p className="text-xs text-slate-400">{car}</p>
                              </div>
                            </div>
                            <span className="text-sm font-bold text-slate-900">
                              {price}
                            </span>
                          </div>

                          <div className="space-y-3 relative pl-4">
                            <div className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-slate-100" />
                            <div className="relative flex items-center gap-3">
                              <div className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full border-2 border-[#6C5CE7] bg-white" />
                              <span className="text-xs font-semibold text-slate-500 w-10">
                                {departTime}
                              </span>
                              <span className="text-sm font-medium text-slate-900">
                                {t.depart}
                              </span>
                            </div>
                            <div className="relative flex items-center gap-3">
                              <div className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full bg-[#6C5CE7]" />
                              <span className="text-xs font-semibold text-slate-500 w-10">
                                {arriveTime}
                              </span>
                              <span className="text-sm font-medium text-slate-900">
                                {t.destination}
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2 text-slate-500">
                              <Zap
                                className="w-3.5 h-3.5 text-amber-500"
                                strokeWidth={1.5}
                              />
                              {t.statut || "Standard"}
                            </span>
                            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                              {t.seats_left} place(s)
                            </span>
                          </div>
                        </article>
                      );
                    })
                  )}
                </div>
              </section>

              {/* Right column */}
              <section className="flex-1 relative bg-[#242424]">
                {/* Leaflet Map Container */}
                <div
                  id="map"
                  className="absolute inset-0 w-full h-full outline-none z-0"
                />

                {/* Search this area button */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[400]">
                  <button className="bg-[#6C5CE7] text-white px-4 py-2 rounded-full shadow-lg shadow-indigo-500/30 text-xs font-semibold hover:bg-[#5a4bd1] flex items-center gap-2 transition-transform active:scale-95">
                    <RefreshCcw className="w-3 h-3" strokeWidth={1.5} />
                    Rechercher dans cette zone
                  </button>
                </div>

                {/* Floating Driver Card (static UI kept) */}
                <div className="absolute bottom-6 right-6 z-[400] w-80">
                  <div className="bg-white rounded-[24px] shadow-2xl overflow-hidden border border-slate-100/50">
                    <div className="p-5 pb-4">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex gap-3">
                          <div className="relative">
                            <img
                              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80"
                              className="w-12 h-12 rounded-full object-cover ring-4 ring-slate-50"
                              alt="Ariyan Josef"
                            />
                            <BadgeCheck
                              className="absolute -bottom-1 -right-1 w-5 h-5 text-blue-500"
                              strokeWidth={1.5}
                            />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900 text-lg leading-tight">
                              Ariyan Josef
                            </h3>
                            <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mt-1">
                              MTO13506
                            </p>
                          </div>
                        </div>
                        <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
                          <Phone className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                      </div>

                      <div className="flex justify-between items-end border-t border-slate-100 pt-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            Trajet Inter-urbain
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Toyota Prius • Hybride
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-slate-400 uppercase font-semibold">
                            Prix
                          </p>
                          <p className="text-lg font-bold text-slate-900">12,50€</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-2 bg-slate-50">
                      <button className="w-full bg-[#FACC15] hover:bg-[#EAB308] text-slate-900 text-sm font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-sm">
                        Réserver ce trajet
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Map Legend / Controls overlay */}
                <div className="absolute bottom-6 left-6 z-[400] flex flex-col gap-2">
                  <div className="bg-white p-2 rounded-xl shadow-lg border border-slate-100">
                    {/* ✅ changed class -> className (no design change, just React correctness) */}
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 text-slate-600">
                      <Navigation className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 text-slate-600 mt-1">
                      <Plus className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 text-slate-600 mt-1">
                      <Minus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </>
        ) : activeTab === "Calendrier" ? (
          <Calender />
        ) : activeTab === "Réservations" ? (
          <Reservation />
        ) : activeTab === "Factures" ? (
          <Factures />
        ) : activeTab === "Covoitureurs" ? (
          <Covoitures />
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400">
            Section {activeTab} en cours de développement
          </div>
        )}
      </main>
    </div>
  );
}