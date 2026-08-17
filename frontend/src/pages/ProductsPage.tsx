import React, { useEffect, useState } from 'react';
import {
  Package, Plus, Search, Filter, Trash2, Edit,
  ExternalLink, Sparkles, FileSearch, Check, ShieldCheck
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { productService } from '../services';
import { Product } from '../types';

interface ProductsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  // Add/Edit Product Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('Serum');
  const [ingredientsText, setIngredientsText] = useState('');
  const [usedInMorning, setUsedInMorning] = useState(true);
  const [usedInNight, setUsedInNight] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setName('');
    setBrand('');
    setCategory('Serum');
    setIngredientsText('');
    setUsedInMorning(true);
    setUsedInNight(false);
    setModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setBrand(p.brand);
    setCategory(p.category);
    setIngredientsText((p.ingredients || []).join(', '));
    setUsedInMorning(p.used_in.includes('morning'));
    setUsedInNight(p.used_in.includes('night'));
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to remove this product from your shelf?')) return;
    try {
      await productService.deleteProduct(id);
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveProduct = async () => {
    if (!name.trim()) return;
    const ingList = ingredientsText
      .split(',')
      .map(i => i.trim())
      .filter(Boolean);

    const usedIn: ('morning' | 'night')[] = [];
    if (usedInMorning) usedIn.push('morning');
    if (usedInNight) usedIn.push('night');

    try {
      if (editingProduct) {
        const updated = await productService.updateProduct(editingProduct.id, {
          name, brand, category, ingredients: ingList, used_in: usedIn
        });
        setProducts(products.map(p => p.id === updated.id ? updated : p));
      } else {
        const created = await productService.createProduct({
          name, brand, category, ingredients: ingList, used_in: usedIn
        });
        setProducts([created, ...products]);
      }
      setModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const categories = ['All', 'Cleanser', 'Toner', 'Serum', 'Treatment', 'Moisturizer', 'Sunscreen'];

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.ingredients && p.ingredients.some(i => i.toLowerCase().includes(searchTerm.toLowerCase())));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-in fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="sage">Skincare Inventory</Badge>
            <span className="text-xs text-stone-500">{products.length} Items Tracked</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
            Product Shelf & Formulations
          </h1>
          <p className="text-xs md:text-sm text-stone-500 mt-0.5">
            Manage your personal skincare collection, inspect formulation ingredients, and link steps.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('ingredients')}
            icon={<FileSearch className="w-4 h-4" />}
          >
            OCR Scanner
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenAdd}
            icon={<Plus className="w-4 h-4" />}
          >
            Add Product
          </Button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by product name, brand, or ingredient (e.g. Niacinamide)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-xs sm:text-sm bg-white"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-skin-700 text-white border-skin-700 shadow-sm'
                  : 'bg-white text-stone-600 border-stone-200 hover:border-skin-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((prod) => (
          <Card
            key={prod.id}
            hoverEffect
            className="p-5 flex flex-col justify-between space-y-4 bg-white"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-skin-600">
                    {prod.brand || 'Cosmetic Brand'}
                  </span>
                  <h3 className="font-semibold text-stone-900 text-base leading-snug">
                    {prod.name}
                  </h3>
                </div>
                <Badge variant="outline" className="text-[10px] shrink-0">
                  {prod.category}
                </Badge>
              </div>

              {/* Usage tags */}
              <div className="flex gap-1.5">
                {prod.used_in.map((u) => (
                  <span
                    key={u}
                    className="px-2 py-0.5 rounded-md bg-skin-50 border border-skin-100 text-[10px] font-medium text-skin-800 capitalize"
                  >
                    {u} routine
                  </span>
                ))}
              </div>

              {/* Ingredients tag cloud */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-medium text-stone-500 block">
                  Key Ingredients ({prod.ingredients?.length || 0}):
                </span>
                <div className="flex flex-wrap gap-1">
                  {(prod.ingredients || []).slice(0, 4).map((ing) => (
                    <span
                      key={ing}
                      className="px-2 py-0.5 rounded bg-stone-100 text-stone-700 text-[10px] font-medium"
                    >
                      {ing}
                    </span>
                  ))}
                  {(prod.ingredients?.length || 0) > 4 && (
                    <span className="text-[10px] text-stone-400 self-center">
                      +{prod.ingredients.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-skin-100 flex items-center justify-between">
              <button
                onClick={() => handleOpenEdit(prod)}
                className="text-xs text-skin-700 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Edit className="w-3 h-3" /> Edit
              </button>

              <button
                onClick={() => handleDelete(prod.id)}
                className="text-xs text-rose-600 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" /> Delete
              </button>
            </div>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && !loading && (
        <Card className="p-12 text-center space-y-3">
          <Package className="w-10 h-10 text-stone-300 mx-auto" />
          <h3 className="font-semibold text-stone-700 text-base">No Products Found</h3>
          <p className="text-xs text-stone-500">Add a product manually or scan a bottle label with the OCR analyzer.</p>
          <Button variant="primary" size="sm" onClick={handleOpenAdd}>
            Add First Product
          </Button>
        </Card>
      )}

      {/* Add / Edit Product Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingProduct ? 'Edit Shelf Product' : 'Add New Skincare Product'}
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-700">Product Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Niacinamide 10% + Zinc 1%"
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700">Brand</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. The Ordinary"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
              >
                <option value="Cleanser">Cleanser</option>
                <option value="Toner">Toner</option>
                <option value="Serum">Serum</option>
                <option value="Treatment">Treatment</option>
                <option value="Moisturizer">Moisturizer</option>
                <option value="Sunscreen">Sunscreen</option>
                <option value="Exfoliant">Exfoliant</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-700">
              Ingredients List (Comma-separated)
            </label>
            <textarea
              rows={3}
              value={ingredientsText}
              onChange={(e) => setIngredientsText(e.target.value)}
              placeholder="e.g. Aqua (Water), Niacinamide, Zinc PCA, Tamarindus Indica Seed Gum, Pentylene Glycol"
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-xs"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-stone-700 block">Used In Routine:</label>
            <div className="flex gap-4 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={usedInMorning}
                  onChange={(e) => setUsedInMorning(e.target.checked)}
                  className="w-4 h-4 rounded text-skin-600"
                />
                <span>Morning (AM)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={usedInNight}
                  onChange={(e) => setUsedInNight(e.target.checked)}
                  className="w-4 h-4 rounded text-skin-600"
                />
                <span>Night (PM)</span>
              </label>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-skin-100">
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveProduct}>
              Save to Shelf
            </Button>
          </div>
        </div>
      </Modal>

      <MedicalDisclaimer />
    </div>
  );
};
