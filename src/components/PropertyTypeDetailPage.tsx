import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle, ArrowRight } from "lucide-react";
import { PropertyType, PROPERTY_TYPES_DATA, TRANSACTIONS_DATA } from "../data";

interface PropertyTypeDetailPageProps {
  id: string;
  onNavigate: (path: string) => void;
}

export default function PropertyTypeDetailPage({ id, onNavigate }: PropertyTypeDetailPageProps) {
  const sector = PROPERTY_TYPES_DATA.find((p) => p.id === id);

  if (!sector) {
    return (
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center space-y-4">
        <h2 className="font-display text-3xl font-medium text-black">Property Sector Not Found</h2>
        <button
          onClick={() => onNavigate("/property-types")}
          className="bg-black text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase hover:opacity-85 transition-opacity"
        >
          Return to Property Sectors
        </button>
      </div>
    );
  }

  // Map sector ID to transaction category field
  const categoryMap: { [key: string]: string } = {
    "residential-land": "Residential Land",
    "commercial-land": "Commercial Land",
    "retail": "Retail",
    "office": "Office",
    "seniors-housing": "Seniors Housing / Assisted Living",
    "residential-horizontal": "Residential (Horizontal) Development",
    "residential-vertical": "Residential (Vertical) Development",
    "industrial": "Industrial",
    "resort": "Resort",
    "lifestyle-development": "Life-Style Development",
    "mineral-royalty": "Mineral & Royalty Assets"
  };

  const targetCategory = categoryMap[id] || sector.title;
  const relatedTransactions = TRANSACTIONS_DATA.filter(
    (t) => t.category.toLowerCase() === targetCategory.toLowerCase()
  );

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    details: `Regarding ${sector.title}: I am interested in reviewing upcoming opportunities and capital advisory placements for this sector.`
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          details: `Regarding ${sector.title}: I am interested in reviewing upcoming opportunities and capital advisory placements for this sector.`
        });
      }, 6000);
    }
  };

  return (
    <div className="pt-28 pb-20 px-6 md:px-10 max-w-7xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => onNavigate("/property-types")}
        className="group inline-flex items-center gap-2 mb-8 text-xs font-semibold tracking-wider uppercase text-neutral-500 hover:text-black transition-colors cursor-pointer font-sans"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        <span>Back to Property Sectors</span>
      </button>

      {/* 50/50 Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* LEFT COLUMN: Bright Image & Inquiry Form */}
        <div className="space-y-10">
          <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-neutral-100 shadow-[0_8px_24px_rgba(0,0,0,0.03)]">
            <img
              src={sector.image}
              alt={sector.title}
              className="w-full h-full object-cover select-none"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Inquiry Form */}
          <div className="bg-white rounded-[16px] p-8 shadow-[0_12px_32px_rgba(0,0,0,0.04)] border border-gray-100/40">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-4"
              >
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                <h3 className="font-display text-2xl font-medium text-black">Inquiry Received</h3>
                <p className="font-sans text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                  Thank you. Your sector-specific inquiry for {sector.title} has been routed directly to our capital structuring desk.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-sans font-bold text-neutral-400 uppercase tracking-widest block">
                    SECTOR ADVISORY DESK
                  </span>
                  <h4 className="font-display text-xl font-medium text-black mb-4">
                    Submit Sector Inquiry
                  </h4>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full bg-neutral-50 text-black border border-gray-150 rounded-full px-5 py-3 text-xs focus:outline-none focus:border-black transition-colors font-sans"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full bg-neutral-50 text-black border border-gray-150 rounded-full px-5 py-3 text-xs focus:outline-none focus:border-black transition-colors font-sans"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Phone Number"
                    className="w-full bg-neutral-50 text-black border border-gray-150 rounded-full px-5 py-3 text-xs focus:outline-none focus:border-black transition-colors font-sans"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400">
                    Inquiry Details
                  </label>
                  <textarea
                    rows={4}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full bg-neutral-50 text-black border border-gray-150 rounded-[12px] px-4 py-3 text-xs focus:outline-none focus:border-black transition-colors font-sans resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#000000] text-white py-3.5 text-xs font-semibold tracking-wider uppercase rounded-full hover:bg-neutral-900 transition-colors duration-300 cursor-pointer font-sans"
                >
                  Initiate Sector Coordination
                </button>
              </form>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Details & Related Closed Transactions */}
        <div className="space-y-8">
          
          {/* Header titles */}
          <div className="space-y-2 border-b border-gray-250/20 pb-6">
            <span className="text-[10px] font-sans font-bold text-neutral-400 tracking-widest uppercase">
              PROPERTY SECTORS
            </span>
            <h1 className="font-display text-2xl sm:text-3xl md:text-5xl font-medium text-black leading-tight">
              {sector.title}
            </h1>
          </div>

          {/* Description */}
          <div className="font-sans text-sm text-gray-500 leading-relaxed space-y-4">
            <p>{sector.description}</p>
            <p>
              Our capital principals hold a multi-generational legacy in this specific asset class. We perform deep structural risk mitigation and modeling to align developers with institutional debt and equity providers.
            </p>
          </div>

          {/* Associated Transactions list */}
          <div className="space-y-4 pt-4">
            <h3 className="font-sans text-xs font-bold text-black uppercase tracking-wider border-b border-gray-150 pb-2.5">
              Closed Transactions in this Sector
            </h3>
            
            {relatedTransactions.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {relatedTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    onClick={() => onNavigate(`/transactions/${transaction.slug}`)}
                    className="flex items-center gap-4 bg-white rounded-[12px] p-4 border border-gray-100 hover:border-black transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.01)] group"
                  >
                    <div className="w-16 h-16 rounded-[8px] overflow-hidden bg-neutral-50 shrink-0">
                      <img
                        src={transaction.image}
                        alt={transaction.title}
                        className="w-full h-full object-cover select-none"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-sans text-xs font-bold text-black truncate group-hover:text-neutral-700">
                        {transaction.title}
                      </h4>
                      <p className="font-sans text-[10px] text-neutral-400 uppercase tracking-wider">
                        {transaction.location}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-sans text-xs font-bold text-black block">
                        {transaction.price}
                      </span>
                      <span className="font-sans text-[9px] text-neutral-400 uppercase tracking-widest group-hover:text-black transition-colors inline-flex items-center gap-0.5">
                        <span>Details</span>
                        <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-neutral-50 rounded-[12px] p-6 text-center border border-dashed border-gray-200">
                <p className="font-sans text-xs text-neutral-400 leading-relaxed max-w-xs mx-auto">
                  Currently structuring private placements and pipeline memorandums for {sector.title}. Contact our Dallas desk to discuss off-market capital placements.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
