import { useState } from "react";
import { Plus, Package, AlertCircle, Loader2, Trash2, Edit } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedButton } from "../components/ui/AnimatedButton";
import { DataTable } from "../components/ui/DataTable";
import { SlideOver } from "../components/ui/SlideOver";
import { StatCard } from "../components/dashboard/StatCard";
import { useProducts } from "../hooks/useProducts"; 

export const Products = () => {
  const { products, isLoading, error, addProduct, updateProduct, deleteProduct } = useProducts(); 
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null); // 🔥 Tracks if we are editing
  
  const [formData, setFormData] = useState({
    name: "",
    category_id: 1, 
    price: "",
    stock: ""
  });

  // Gracefully reset everything when the drawer closes
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ name: "", category_id: 1, price: "", stock: "" });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const payload = {
      ...formData,
      category_id: parseInt(formData.category_id),
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    };

    // 🔥 Dynamically choose between updating or adding
    let result;
    if (editingId) {
      result = await updateProduct(editingId, payload);
    } else {
      result = await addProduct(payload);
    }
    
    setIsSubmitting(false);
    
    if (result.success) {
      handleCloseModal(); 
    } else {
      alert("Error saving to database: " + result.error); 
    }
  };

  const categoryMap = {
    1: "Bread",
    2: "Pastry",
    3: "Cakes",
    4: "Beverages",
    7: "Specialty" 
  };

  const columns = [
    { header: "Product Name", accessor: "name", cell: (row) => <span className="font-semibold text-white">{row.name}</span> },
    { 
      header: "Category", 
      accessor: "category", 
      cell: (row) => <span className="text-gray-400">{categoryMap[row.category_id] || `Category ${row.category_id}`}</span> 
    },
    { header: "Price", accessor: "price", cell: (row) => `$${row.price ? row.price.toFixed(2) : '0.00'}` },
    { header: "Stock", accessor: "stock", cell: (row) => <span className="text-gray-300">{row.stock} units</span> },
    { header: "Status", accessor: "status", cell: (row) => {
        const status = row.stock > 10 ? 'In Stock' : row.stock > 0 ? 'Low Stock' : 'Out of Stock';
        return (
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            status === 'In Stock' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
            status === 'Low Stock' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
            'bg-rose-500/10 text-rose-400 border border-rose-500/20'
          }`}>
            {status}
          </span>
        )
      }
    },
    { 
      header: "Actions", 
      accessor: "actions", 
      cell: (row) => (
        <div className="flex items-center gap-2">
          {/* 🔥 NEW: Wired up the Edit Button */}
          <button 
            onClick={() => {
              setEditingId(row.id);
              setFormData({
                name: row.name,
                category_id: row.category_id,
                price: row.price,
                stock: row.stock
              });
              setIsModalOpen(true);
            }}
            className="p-2 text-gray-500 hover:text-primary transition-all duration-300 bg-white/[0.02] hover:bg-primary/10 rounded-lg shadow-sm"
          >
            <Edit className="w-4 h-4" />
          </button>

          <button 
            onClick={async () => {
              if(window.confirm(`Are you sure you want to delete ${row.name}?`)) {
                await deleteProduct(row.id);
              }
            }}
            className="p-2 text-gray-500 hover:text-rose-400 transition-all duration-300 bg-white/[0.02] hover:bg-rose-500/10 rounded-lg shadow-sm hover:shadow-[0_0_15px_rgba(244,63,94,0.3)]"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ) 
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-[1600px] mx-auto pb-10"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
            Inventory Database
          </h2>
          <p className="text-gray-400 mt-2 text-sm font-medium">Manage your bakery items, pricing, and stock levels.</p>
        </div>
        <AnimatedButton icon={Plus} onClick={() => {
          setEditingId(null);
          setFormData({ name: "", category_id: 1, price: "", stock: "" });
          setIsModalOpen(true);
        }}>
          Add New Product
        </AnimatedButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Products" numericValue={products.length || 0} icon={Package} delay={0.1} />
        <StatCard title="Low Stock Alerts" numericValue={products.filter(p => p.stock > 0 && p.stock <= 10).length || 0} icon={AlertCircle} trend="down" trendValue="Needs attention" delay={0.2} />
        <StatCard title="Total Inventory Value" numericValue={products.reduce((sum, p) => sum + (p.price * p.stock), 0) || 0} prefix="$" icon={Package} delay={0.3} />
      </div>

      <div className="pt-4">
        {isLoading && products.length === 0 ? (
          <div className="w-full h-64 flex flex-col items-center justify-center border border-white/[0.05] bg-white/[0.02] rounded-2xl">
            <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
            <p className="text-gray-400 font-medium">Syncing with Database...</p>
          </div>
        ) : error ? (
          <div className="w-full p-6 border border-rose-500/20 bg-rose-500/10 rounded-2xl text-center">
            <p className="text-rose-400 font-bold mb-1">Connection Error</p>
            <p className="text-rose-300 text-sm">{error}</p>
          </div>
        ) : (
          <DataTable columns={columns} data={products} />
        )}
      </div>

      <SlideOver 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        title={editingId ? "Edit Product" : "Add New Product"} // Dynamic Title
      >
        <form onSubmit={handleSubmit} className="space-y-6 flex flex-col h-full">
          <div className="flex-1 space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Product Name</label>
              <input required name="name" value={formData.name} onChange={handleInputChange} type="text" className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner" placeholder="e.g. Sourdough Loaf" />
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Category</label>
              <select name="category_id" value={formData.category_id} onChange={handleInputChange} className="w-full bg-[#09090b] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer">
                <option value={1}>Bread</option>
                <option value={2}>Pastry</option>
                <option value={3}>Cakes</option>
                <option value={4}>Beverages</option>
                <option value={7}>Specialty</option>
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Price ($)</label>
                <input required name="price" value={formData.price} onChange={handleInputChange} type="number" step="0.01" className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="0.00" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Initial Stock</label>
                <input required name="stock" value={formData.stock} onChange={handleInputChange} type="number" className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="0" />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/[0.05] mt-auto pb-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                isSubmitting 
                ? "bg-primary/50 text-white cursor-not-allowed" 
                : "bg-primary text-white hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.4)]"
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Saving to Database...
                </>
              ) : (
                editingId ? "Save Changes" : "Save Product" // Dynamic Button Text
              )}
            </button>
          </div>
        </form>
      </SlideOver>
    </motion.div>
  );
};