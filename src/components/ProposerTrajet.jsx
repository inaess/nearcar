import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Car, 
  MapPin, 
  Calendar, 
  Clock, 
  Euro, 
  Users, 
  Package, 
  Dog, 
  Cigarette, 
  FileText,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { supabase } from "../supabaseClient";

export default function ProposerTrajet() {
  const [cars, setCars] = useState([]);
  const [loadingCars, setLoadingCars] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    depart: "",
    destination: "",
    date_heure: "",
    heure_arrivee: "",
    prix: "",
    seats_total: 1,
    id_voiture: "",
    description: "",
    bagages_autorises: false,
    animaux_autorises: false,
    fumeur_autorise: false,
  });

  // ✅ Vérifier l'authentification et charger les voitures
  // ✅ Vérifier l'authentification et charger les voitures
useEffect(() => {
  const checkAuthAndLoadCars = async () => {
    setLoadingCars(true);
    setError("");

    try {
      // 1. Vérifier l'authentification
      const { data: authData, error: authError } = await supabase.auth.getUser();

      if (authError || !authData?.user) {
        setError("Vous devez être connecté pour proposer un trajet.");
        setLoadingCars(false);
        setTimeout(() => navigate("/login"), 2000);
        return;
      }

      // 2. Récupérer le profil utilisateur
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("prenom, nom, photo")
        .eq("id", authData.user.id)
        .single();

        console.log("👤 User Data:", userData);
        console.log("👤 User Error:", userError);

      setCurrentUser({
        id: authData.user.id,
        prenom: userData?.prenom || authData.user.user_metadata?.prenom || "Utilisateur",
        nom: userData?.nom || authData.user.user_metadata?.nom || "",
        avatar: userData?.photo || authData.user.user_metadata?.avatar_url || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
      });

      // 3. Charger les voitures de l'utilisateur (SILENCIEUSEMENT)
      try {
        const { data: carsData, error: carsError } = await supabase
          .from("voitures")
          .select("id_voiture, marque, modele, immatriculation, couleur, type_carburant, image_url")
          .eq("id_proprietaire", authData.user.id)
          .eq("statut", "actif")
          .order("created_at", { ascending: false });

        if (carsError) {
          console.warn("Note: Pas de voitures disponibles", carsError);
          // NE PAS AFFICHER D'ERREUR - c'est normal si pas de voiture
        } else {
          setCars(carsData || []);
          console.log("🚗 Voitures chargées:", carsData);
        }
      } catch (carErr) {
        console.log("Table voitures non disponible:", carErr);
        // NE PAS AFFICHER D'ERREUR
      }

    } catch (err) {
      console.error("Erreur initialisation:", err);
      // Seulement afficher les erreurs d'authentification
      if (err.message.includes("auth") || err.message.includes("authentification")) {
        setError("Une erreur d'authentification est survenue.");
      }
    } finally {
      setLoadingCars(false);
    }
  };

  checkAuthAndLoadCars();
}, [navigate]);

  // ✅ Gestion du changement dans le formulaire
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    if (error) setError("");
    if (success) setSuccess("");
  };

  // ✅ Validation du formulaire
  const validateForm = () => {
    const errors = [];

    if (!form.depart.trim()) errors.push("Le lieu de départ est requis.");
    if (!form.destination.trim()) errors.push("La destination est requise.");
    if (form.depart.trim().toLowerCase() === form.destination.trim().toLowerCase()) {
      errors.push("Le départ et la destination doivent être différents.");
    }
    if (!form.date_heure) errors.push("La date et heure de départ sont requises.");
    if (!form.prix) errors.push("Le prix est requis.");
    if (parseFloat(form.prix) <= 0) errors.push("Le prix doit être supérieur à 0.");
    if (parseInt(form.seats_total) < 1) errors.push("Le nombre de places doit être au moins 1.");
    if (parseInt(form.seats_total) > 8) errors.push("Le nombre maximum de places est 8.");
    // if (!form.id_voiture) errors.push("Vous devez sélectionner une voiture.");

    // Vérification que la date/heure est dans le futur
    if (form.date_heure) {
      const selectedDate = new Date(form.date_heure);
      const now = new Date();
      if (selectedDate <= now) {
        errors.push("La date et heure doivent être dans le futur.");
      }
    }

    return errors;
  };

  // ✅ Soumission du formulaire
  // ✅ Soumission du formulaire AVEC DEBUG
// ✅ Soumission du formulaire - VERSION FINALE CORRIGÉE
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");
  setSuccess("");

  console.log("🚀 Début de la soumission du formulaire");

  // Validation
  const validationErrors = validateForm();
  if (validationErrors.length > 0) {
    console.log("❌ Erreurs de validation:", validationErrors);
    setError(validationErrors.join(" "));
    setLoading(false);
    return;
  }

  try {
    // 1. Vérifier à nouveau l'authentification AVEC DEBUG
    console.log("🔍 Vérification de l'authentification...");
    const { data: authData, error: authError } = await supabase.auth.getUser();
    
    console.log("🔍 Auth Data:", {
      hasUser: !!authData?.user,
      userId: authData?.user?.id,
      email: authData?.user?.email,
      authError: authError?.message
    });

    if (authError || !authData?.user) {
      console.error("❌ Pas authentifié");
      setError("Session expirée. Veuillez vous reconnecter.");
      setLoading(false);
      return;
    }

    // 2. Vérifier que l'utilisateur existe dans la table `users`
    console.log("👤 Vérification utilisateur dans table users...");
    const { data: userCheck, error: userCheckError } = await supabase
      .from("users")
      .select("id")
      .eq("id", authData.user.id)
      .single();

    console.log("👤 User check:", { userCheck, userCheckError });

    if (userCheckError && !userCheckError.message.includes("No rows found")) {
      console.warn("⚠️ Utilisateur pas encore dans table users, insertion automatique...");
      
      // Créer l'utilisateur dans la table users si nécessaire
      const { error: createUserError } = await supabase
        .from("users")
        .insert([{
          id: authData.user.id,
          email: authData.user.email,
          prenom: authData.user.user_metadata?.prenom || "Utilisateur",
          nom: authData.user.user_metadata?.nom || "",
          created_at: new Date().toISOString()
        }]);

      if (createUserError) {
        console.warn("⚠️ Impossible de créer l'utilisateur:", createUserError);
      }
    }

    // 3. PAYLOAD FINAL POUR VOTRE SCHÉMA
    const payload = {
      id_conducteur: authData.user.id,
      id_voiture: form.id_voiture ? parseInt(form.id_voiture, 10) : null,
      depart: form.depart.trim(),
      destination: form.destination.trim(),
      date_heure: new Date(form.date_heure).toISOString(),
      heure_arrivee: form.heure_arrivee || null,
      prix: parseFloat(form.prix),
      seats_total: parseInt(form.seats_total, 10),
      seats_left: parseInt(form.seats_total, 10),
      description: form.description.trim() || null,
      bagages_autorises: form.bagages_autorises,
      animaux_autorises: form.animaux_autorises,
      fumeur_autorise: form.fumeur_autorise,
      statut: "disponible",
      // NOTE: created_at est géré automatiquement par DEFAULT NOW() dans la DB
    };

    console.log("📦 PAYLOAD FINAL pour insertion:", JSON.stringify(payload, null, 2));

    // 4. Test: Vérifier d'abord si la table existe et est accessible
    console.log("🧪 Test d'accès à la table trajets...");
    const { count, error: countError } = await supabase
      .from("trajets")
      .select("*", { count: 'exact', head: true });

    console.log("🧪 Test count:", { count, countError });

    // 5. Insertion dans la base de données - ESSAI 1
    console.log("💾 Tentative d'insertion...");
    let result = await supabase
      .from("trajets")
      .insert([payload])
      .select()
      .single();

    console.log("💾 Résultat insertion (essai 1):", result);

    // 6. Si échec, essayer sans certaines colonnes optionnelles
    if (result.error) {
      console.warn("⚠️ Premier échec, tentative avec payload simplifié...");
      
      // Payload simplifié (sans colonnes potentiellement problématiques)
      const simplePayload = {
        id_conducteur: authData.user.id,
        depart: form.depart.trim(),
        destination: form.destination.trim(),
        date_heure: new Date(form.date_heure).toISOString(),
        prix: parseFloat(form.prix),
        seats_total: parseInt(form.seats_total, 10),
        seats_left: parseInt(form.seats_total, 10),
        statut: "disponible"
      };

      console.log("📦 Payload simplifié:", JSON.stringify(simplePayload, null, 2));

      result = await supabase
        .from("trajets")
        .insert([simplePayload])
        .select()
        .single();

      console.log("💾 Résultat insertion (essai 2):", result);
    }

    // 7. Gestion des erreurs
    if (result.error) {
      console.error("❌ ERREUR DÉTAILLÉE Supabase:", {
        code: result.error.code,
        message: result.error.message,
        details: result.error.details,
        hint: result.error.hint
      });

      let errorMessage = result.error.message;
      
      // Messages d'erreur plus clairs
      if (result.error.code === "42501") {
        errorMessage = "Permission refusée. Vérifiez les politiques RLS dans Supabase.";
      } else if (result.error.code === "23503") {
        errorMessage = "Erreur de référence: L'utilisateur ou la voiture n'existe pas.";
      } else if (result.error.code === "23502") {
        errorMessage = "Champ obligatoire manquant dans la table trajets.";
      } else if (result.error.message.includes("column") && result.error.message.includes("does not exist")) {
        errorMessage = `Colonne inexistante dans la table trajets. ${result.error.message}`;
      }
      
      throw new Error(errorMessage);
    }

    // 8. SUCCÈS
    console.log("✅ INSERTION RÉUSSIE! Trajet créé avec ID:", result.data?.id_trajet);
    
    // Vérification finale
    const { data: verifyData } = await supabase
      .from("trajets")
      .select("*")
      .eq("id_trajet", result.data.id_trajet)
      .single();

    console.log("🔍 Vérification finale:", verifyData);

    setSuccess("✅ Trajet publié avec succès ! Redirection dans 2 secondes...");
    
    // Réinitialiser le formulaire
    setForm({
      depart: "",
      destination: "",
      date_heure: "",
      heure_arrivee: "",
      prix: "",
      seats_total: 1,
      id_voiture: "",
      description: "",
      bagages_autorises: false,
      animaux_autorises: false,
      fumeur_autorise: false,
    });

    // Rediriger après 2 secondes
    setTimeout(() => {
      navigate("/dashboard?tab=Trajets");
    }, 2000);

  } catch (err) {
    console.error("🔥 ERREUR FATALE dans handleSubmit:", err);
    setError("Erreur: " + err.message);
  } finally {
    setLoading(false);
  }
};

  // ✅ Si chargement initial
  if (loadingCars && !currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6C5CE7] mx-auto mb-4"></div>
          <p className="text-slate-600">Chargement de vos informations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Retour"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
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

            {currentUser && (
              <div className="hidden md:flex items-center gap-3">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.prenom}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {currentUser.prenom} {currentUser.nom}
                  </p>
                  <p className="text-xs text-slate-400 truncate">Conducteur</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
            <Car className="w-8 h-8 text-[#6C5CE7]" />
            Proposer un trajet
          </h1>
          <p className="text-slate-600">
            Remplissez les détails de votre trajet pour le partager avec d'autres voyageurs.
          </p>
        </div>

        {/* Alert Messages */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-red-700 font-medium">Erreur</p>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-emerald-700 font-medium">Succès !</p>
              <p className="text-emerald-600 text-sm">{success}</p>
            </div>
          </div>
        )}

        {/* Formulaire */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Section 1: Itinéraire */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#6C5CE7]" />
                  Itinéraire
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Ville de départ *
                    </label>
                    <input
                      type="text"
                      name="depart"
                      value={form.depart}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] transition-all disabled:opacity-50"
                      placeholder="Ex: Paris, Gare de Lyon"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Destination *
                    </label>
                    <input
                      type="text"
                      name="destination"
                      value={form.destination}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] transition-all disabled:opacity-50"
                      placeholder="Ex: Lyon, Part-Dieu"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Date et heure */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#6C5CE7]" />
                  Date et heure
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Date et heure de départ *
                    </label>
                    <input
                      type="datetime-local"
                      name="date_heure"
                      value={form.date_heure}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      min={new Date().toISOString().slice(0, 16)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] transition-all disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Heure d'arrivée estimée
                    </label>
                    <input
                      type="time"
                      name="heure_arrivee"
                      value={form.heure_arrivee}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] transition-all disabled:opacity-50"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Tarifs et places */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Euro className="w-5 h-5 text-[#6C5CE7]" />
                  Tarifs et places
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Prix par personne (€) *
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        name="prix"
                        value={form.prix}
                        onChange={handleChange}
                        required
                        disabled={loading}
                        min="1"
                        step="0.5"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] transition-all disabled:opacity-50 pl-12"
                        placeholder="12.50"
                      />
                      <div className="absolute left-4 top-1/2 -translate-y-1/2">
                        <Euro className="w-4 h-4 text-slate-400" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Places disponibles *
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        name="seats_total"
                        value={form.seats_total}
                        onChange={handleChange}
                        required
                        disabled={loading}
                        min="1"
                        max="8"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] transition-all disabled:opacity-50 pl-12"
                      />
                      <div className="absolute left-4 top-1/2 -translate-y-1/2">
                        <Users className="w-4 h-4 text-slate-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Voiture */}
              {/* Section 4: Voiture (optionnelle) */}
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                        <Car className="w-5 h-5 text-[#6C5CE7]" />
                        Véhicule (optionnel)
                    </h2>
  
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                    Sélectionnez votre voiture
                    <span className="text-slate-400 font-normal ml-1">(facultatif)</span>
                    </label>
                    <select name="id_voiture" value={form.id_voiture} onChange={handleChange}
                        disabled={loading}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] transition-all disabled:opacity-50"
                    >
                        <option value="">Je n'ai pas encore de voiture</option>
                        {loadingCars ? (
                            <option value="" disabled>Chargement de vos voitures...</option>
                        ) : (
                            cars.map((car) => (
                            <option key={car.id_voiture} value={car.id_voiture}>
                                {car.marque} {car.modele} • {car.immatriculation}
                            </option>
                            ))
                        )}
                    </select>
                    <p className="text-sm text-slate-500 mt-2">
                    Vous pouvez ajouter une voiture plus tard dans votre profil si vous le souhaitez.
                    </p>
                </div>
                </div>

              {/* Section 5: Options */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#6C5CE7]" />
                  Options et description
                </h2>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Description (optionnelle)
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    disabled={loading}
                    rows="3"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] transition-all disabled:opacity-50"
                    placeholder="Informations supplémentaires : point de rencontre exact, conditions particulières, etc."
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4 pt-2">
                  <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      name="bagages_autorises"
                      checked={form.bagages_autorises}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-5 h-5 text-[#6C5CE7] rounded focus:ring-[#6C5CE7]/20"
                    />
                    <Package className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Bagages</p>
                      <p className="text-xs text-slate-500">Autorisés</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      name="animaux_autorises"
                      checked={form.animaux_autorises}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-5 h-5 text-[#6C5CE7] rounded focus:ring-[#6C5CE7]/20"
                    />
                    <Dog className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Animaux</p>
                      <p className="text-xs text-slate-500">Autorisés</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      name="fumeur_autorise"
                      checked={form.fumeur_autorise}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-5 h-5 text-[#6C5CE7] rounded focus:ring-[#6C5CE7]/20"
                    />
                    <Cigarette className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Fumeur</p>
                      <p className="text-xs text-slate-500">Autorisé</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  disabled={loading}
                  className="flex-1 px-6 py-3 border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-colors disabled:opacity-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={loading }
                  className="flex-1 px-6 py-3 bg-[#6C5CE7] text-white rounded-xl font-medium hover:bg-[#5a4bd1] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Publication en cours...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Publier le trajet
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}