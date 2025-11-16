import { useState } from "react";
import AddProduct from "./pages/AddProduct.jsx";
import ProductList from "./pages/ProductList.jsx";
import "./index.css";
function App() {
  const [activeTab, setActiveTab] = useState("products");
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Callback pour rafraîchir la liste après ajout d'un produit
  const handleProductAdded = () => {
    setRefreshTrigger(prev => prev + 1);
    setActiveTab("products"); // Retour automatique à la liste
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-black">
            Mini Boutique React
          </h1>
        </div>
      </header>

      {/* Navigation par onglets */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab("products")}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition ${
                activeTab === "products"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Produits
            </button>
            <button
              onClick={() => setActiveTab("add")}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition ${
                activeTab === "add"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Ajouter un produit
            </button>
          </div>
        </div>
      </nav>

      {/* Contenu principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "products" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                Liste des produits
              </h2>
              <button
                onClick={() => setRefreshTrigger(prev => prev + 1)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition flex items-center space-x-2"
              >
                <span>🔄</span>
                <span>Actualiser</span>
              </button>
            </div>
            <ProductList key={refreshTrigger} />
          </div>
        )}

        {activeTab === "add" && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Ajouter un nouveau produit
            </h2>
            <AddProduct onProductAdded={handleProductAdded} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2024 Mini Boutique React - Gestion de produits simplifiée
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App