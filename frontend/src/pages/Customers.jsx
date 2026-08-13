import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Phone, MapPin, Trash2, Plus, Loader2, ShieldCheck, Search, Download } from "lucide-react";
import { useCustomers } from "../hooks/useCustomers";

export const Customers = () => {
  const { customers, isLoading, addCustomer, deleteCustomer } = useCustomers();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await addCustomer({ name, email, phone, address });
    if (result.success) {
      setName("");
      setEmail("");
      setPhone("");
      setAddress("");
    }
    setIsSubmitting(false);
  };

  const filteredCustomers = customers.filter((customer) => 
    customer.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const exportToCSV = () => {
    const headers = ["ID", "Name", "Email", "Phone", "Address"];
    const rows = customers.map(c => [c.id, `"${c.name}"`, `"${c.email || ''}"`, `"${c.phone || ''}"`, `"${c.address || ''}"`]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "bakery_customers.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      
      {/* Header with Search and Export */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
            Client Network
          </h2>
          <p className="text-gray-400 mt-2 text-sm font-medium">Manage your VIP bakery customers and contact details.</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
              type="text" 
              placeholder="Search clients..." 
              className="w-full bg-[#09090b] border border-white/[0.1] rounded-2xl pl-11 pr-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm shadow-xl" 
            />
          </div>

          <button 
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.1] text-gray-300 hover:text-white hover:bg-white/[0.08] transition-all text-sm font-bold shadow-xl shrink-0"
            title="Export CSV"
          >
            <Download className="w-4 h-4 text-primary" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Add Customer Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="bg-[#09090b] border border-white/[0.05] rounded-3xl p-6 h-fit shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
          
          <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6 relative z-10">
            <Plus className="w-5 h-5 text-primary" />
            New Client
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input required value={name} onChange={(e) => setName(e.target.value)} type="text" className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl pl-11 pr-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm" placeholder="Jane Doe" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl pl-11 pr-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm" placeholder="jane@bakery.com" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} type="text" className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl pl-11 pr-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm" placeholder="(555) 123-4567" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Address</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input value={address} onChange={(e) => setAddress(e.target.value)} type="text" className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl pl-11 pr-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm" placeholder="123 Bakery Lane" />
              </div>
            </div>
            
            <button type="submit" disabled={isSubmitting || !name} className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Register Client"}
            </button>
          </form>
        </motion.div>

        {/* Right Side: Glowing Rolodex Grid */}
        <div className="lg:col-span-2">
          {isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence>
                {filteredCustomers.map((customer, index) => (
                  <motion.div 
                    key={customer.id}
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: index * 0.05 }}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300 relative group"
                  >
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => deleteCustomer(customer.id)} className="p-2 text-rose-400/70 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold text-xl shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.2)]">
                        {customer.name ? customer.name.charAt(0).toUpperCase() : "C"}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white flex items-center gap-2">
                          {customer.name}
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        </h4>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 text-gray-400">ID: #{customer.id}</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-gray-400">
                      {customer.email && <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-gray-500" /> {customer.email}</p>}
                      {customer.phone && <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-gray-500" /> {customer.phone}</p>}
                      {customer.address && <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-500" /> {customer.address}</p>}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredCustomers.length === 0 && (
                <div className="col-span-full py-16 text-center border border-white/[0.05] border-dashed rounded-2xl text-gray-500">
                  No matching clients found.
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </motion.div>
  );
};