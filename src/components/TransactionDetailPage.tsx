import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle, Mail, Phone, ArrowRight } from "lucide-react";
import { Transaction, TRANSACTIONS_DATA } from "../data";

interface TransactionDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export default function TransactionDetailPage({ slug, onNavigate }: TransactionDetailPageProps) {
  const transaction = TRANSACTIONS_DATA.find((t) => t.slug === slug);

  if (!transaction) {
    return (
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center space-y-4">
        <h2 className="font-display text-3xl font-medium text-black">Transaction Not Found</h2>
        <button
          onClick={() => onNavigate("/transactions")}
          className="bg-black text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase hover:opacity-85 transition-opacity"
        >
          Return to Transactions
        </button>
      </div>
    );
  }

  const [activeImage, setActiveImage] = useState(transaction.image);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    details: `Regarding ${transaction.title} (${transaction.location}): I would like to review the financial modeling and underwriting files for this transaction.`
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
          details: `Regarding ${transaction.title} (${transaction.location}): I would like to review the financial modeling and underwriting files for this transaction.`
        });
      }, 6000);
    }
  };

  return (
    <div className="pt-28 pb-20 px-6 md:px-10 max-w-7xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => onNavigate("/transactions")}
        className="group inline-flex items-center gap-2 mb-8 text-xs font-semibold tracking-wider uppercase text-neutral-500 hover:text-black transition-colors cursor-pointer font-sans"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        <span>Back to Transactions</span>
      </button>

      {/* 50/50 Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* LEFT COLUMN: Gallery & Inquiry Form */}
        <div className="space-y-10">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-neutral-100 shadow-[0_8px_24px_rgba(0,0,0,0.03)] relative">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={activeImage}
                alt={transaction.title}
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Gallery Thumbnails */}
            <div className="grid grid-cols-3 gap-3">
              {transaction.gallery.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`aspect-[4/3] rounded-[12px] overflow-hidden border-2 transition-all cursor-pointer relative bg-neutral-50 ${
                    activeImage === imgUrl ? "border-black scale-[0.98]" : "border-transparent hover:border-neutral-300"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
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
                  Thank you. Your request for financial underwriting materials on {transaction.title} has been forwarded to our principal desks.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-sans font-bold text-neutral-400 uppercase tracking-widest block">
                    TRANSACTION INQUIRY
                  </span>
                  <h4 className="font-display text-xl font-medium text-black mb-4">
                    Coordinate on this Asset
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
                    Request Details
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
                  Request Underwriting Data
                </button>
              </form>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Details & Specs Sheets */}
        <div className="space-y-8">
          
          {/* Header titles */}
          <div className="space-y-2 border-b border-gray-250/20 pb-6">
            <span className="text-[10px] font-sans font-semibold text-neutral-400 tracking-widest uppercase bg-neutral-100 px-3 py-1 rounded-full">
              {transaction.category}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl md:text-5xl font-medium text-black leading-tight">
              {transaction.title}
            </h1>
            <p className="font-sans text-xs font-medium text-neutral-400 tracking-wider uppercase flex items-center gap-1">
              <span>{transaction.location}</span>
            </p>
          </div>

          {/* Description */}
          <div className="font-sans text-sm text-gray-500 leading-relaxed space-y-4">
            <p>{transaction.description}</p>
            <p>
              Underwritten with the discipline that defines Crow Finance, this project highlights our capacity to optimize structures in fluid interest rate environments.
            </p>
          </div>

          {/* Financial Snapshot Box */}
          <div className="bg-white rounded-[16px] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.02)] border border-gray-100/40 space-y-4">
            <h3 className="font-sans text-xs font-bold text-black uppercase tracking-wider border-b border-gray-50 pb-2.5">
              Financial Snapshot
            </h3>
            <div className="space-y-3 font-sans text-xs">
              <div className="flex items-center justify-between py-1 border-b border-gray-50">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Acquisition Price</span>
                <span className="text-black font-bold">{transaction.acquisitionPrice}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-50">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Capital Structure</span>
                <span className="text-black font-semibold">{transaction.capitalStructure}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-50">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Debt Provider</span>
                <span className="text-black font-semibold">{transaction.debtProvider}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-50">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Equity Partner</span>
                <span className="text-black font-semibold">{transaction.equityPartner}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Sponsor</span>
                <span className="text-black font-semibold">{transaction.sponsor}</span>
              </div>
            </div>
          </div>

          {/* Detailed Specs Sheet Table */}
          <div className="bg-white rounded-[16px] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.02)] border border-gray-100/40 space-y-4">
            <h3 className="font-sans text-xs font-bold text-black uppercase tracking-wider border-b border-gray-50 pb-2.5">
              Detailed Specifications
            </h3>
            <div className="space-y-3 font-sans text-xs">
              <div className="flex items-center justify-between py-1 border-b border-gray-50">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Total Area</span>
                <span className="text-black font-semibold">{transaction.squareFootage}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-50">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Occupancy</span>
                <span className="text-black font-semibold">{transaction.occupancy}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-50">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Year Completed</span>
                <span className="text-black font-semibold">{transaction.yearBuilt}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-50">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Zoning Class</span>
                <span className="text-black font-semibold">{transaction.zoning}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-50">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Target Holding Period</span>
                <span className="text-black font-semibold">{transaction.holdingPeriod}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-neutral-400 font-medium uppercase tracking-wider">Exit Strategy</span>
                <span className="text-black font-semibold">{transaction.exitStrategy}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
