import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      setError(err.message || "Échec du chargement des produits");
      console.error("Erreur lors du chargement des produits:", err);
    } finally {
      setLoading(false);
    }
  };

  // Filtrage + tri
  const filteredAndSortedProducts = products
    .filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sellerName.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  // Pagination calcul
  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredAndSortedProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Fermer le modal à la touche Échap
  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct]);
  // Reset page quand recherche change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortBy]);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow animate-pulse h-64" />
          ))}
        </div>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="p-6 bg-white border-l-4 border-red-500 rounded shadow">
          <h2 className="text-red-600 font-bold text-lg mb-2">Erreur</h2>
          <p className="text-gray-700 mb-4">{error}</p>
          <button
            onClick={fetchProducts}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  // Empty State
  if (products.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Aucun produit disponible
      </div>
    );
  }

  return (
    <>
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-6">Marketplace</h1>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-3 border rounded-lg"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border rounded-lg bg-white"
            >
              <option value="newest">Plus récents</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="name">Nom A–Z</option>
            </select>
          </div>
        </div>

        {/* Produits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentProducts.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden cursor-pointer"
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProduct(p)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setSelectedProduct(p);
              }}
            >
              <div className="bg-gray-200 relative flex items-center justify-center">
                {p.image ? (
                  <img
                    src={`http://localhost:5000/uploads/${p.image}`}
                    className="w-full h-auto object-contain"
                    alt={p.name}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    Aucune image
                  </div>
                )}

                <span className="absolute top-3 right-3 bg-indigo-600 text-white px-3 py-1 rounded-lg font-bold">
                  {p.price}Fdj
                </span>
              </div>

              <div className="p-4">
                <h2 className="text-lg font-bold">{p.name}</h2>
                <p className="text-sm text-gray-600 line-clamp-2">{p.description}</p>

                <button
                  className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProduct(p);
                  }}
                >
                  Contacter
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center mt-10 space-x-2">

          {/* Previous */}
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border 
              ${currentPage === 1
                ? "opacity-40 cursor-not-allowed"
                : "bg-white hover:bg-gray-100 shadow"}`
            }
          >
            Précédent
          </button>

          {/* Page Numbers */}
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border shadow
                ${currentPage === i + 1
                  ? "bg-indigo-600 text-white"
                  : "bg-white hover:bg-gray-100"}
              `}
            >
              {i + 1}
            </button>
          ))}

          {/* Next */}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border 
              ${currentPage === totalPages
                ? "opacity-40 cursor-not-allowed"
                : "bg-white hover:bg-gray-100 shadow"}`
            }
          >
            Suivant
          </button>

        </div>

      </div>
    </div>

    {selectedProduct && (
      <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
        <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedProduct(null)} />

        <div className="relative z-10 w-full max-w-2xl mx-4">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gray-100 flex items-center justify-center overflow-hidden">
              {selectedProduct.image ? (
                <img
                  src={`http://localhost:5000/uploads/${selectedProduct.image}`}
                  alt={selectedProduct.name}
                  className="w-full h-auto object-contain"
                />
              ) : (
                <div className="text-gray-400">Aucune image</div>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">{selectedProduct.name}</h3>
                <span className="ml-4 inline-flex items-center rounded-lg bg-indigo-600 px-3 py-1 text-white font-bold">
                  ${selectedProduct.price}
                </span>
              </div>

              <p className="text-gray-700 mb-4 whitespace-pre-line">
                {selectedProduct.description || "Aucune description fournie."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-lg bg-gray-50">
                  <div className="text-gray-500">Vendeur</div>
                  <div className="font-semibold text-gray-900">{selectedProduct.sellerName}</div>
                </div>
                <div className="p-4 rounded-lg bg-gray-50">
                  <div className="text-gray-500">Contact</div>
                  <div className="font-semibold text-gray-900 break-all">{selectedProduct.contact}</div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href={selectedProduct.image ? `http://localhost:5000/uploads/${selectedProduct.image}` : "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50"
                >
                  Voir l'image
                </a>
                <button
                  className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                  onClick={() => setSelectedProduct(null)}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>

          <button
            aria-label="Fermer"
            className="absolute -top-3 -right-3 bg-white text-gray-500 hover:text-gray-700 rounded-full shadow-lg p-2"
            onClick={() => setSelectedProduct(null)}
          >
            ×
          </button>
        </div>
      </div>
    )}
    </>
  );
};

export default ProductList;
