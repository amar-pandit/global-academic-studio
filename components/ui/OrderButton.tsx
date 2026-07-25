"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, X, Send, ShieldCheck, 
  FileText, User, ListChecks, UploadCloud, MessageSquare, ArrowLeft, CheckCircle2
} from "lucide-react";

interface Tier {
  name: string;
  price: string;
}

interface OrderButtonProps {
  service: string;
  startingPrice: string;
  tiers: Tier[];
  className: string;
}

export default function OrderButton({
  service,
  startingPrice,
  tiers,
  className,
}: OrderButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [formData, setFormData] = useState({
    // Step 1: Project Details
    projectTitle: "",
    subject: "",
    department: "",
    university: "",
    semester: "",
    projectType: service,
    selectedTierIndex: "0", // NEW: Replaced 'pages' with tier index
    deadline: "",
    
    // Step 2: Personal Info
    fullName: "",
    email: "",
    country: "",
    city: "",
    phone: "",

    // Step 3: Requirements
    language: "English",
    formatting: "APA",
    referenceRequired: "Yes",
    plagiarismReport: "Yes",
    aiFreeContent: "Yes",
    sourceCode: "No",
    pptRequired: "No",
    vivaQuestions: "No",
    urgency: "Normal",

    // Step 4: Instructions
    instructions: "",
  });

  // Lock scrolling on main page when full-screen form is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- Live Price Calculation based on Images ---
  // 1. Get Base Price from selected tier
  const activeTier = tiers && tiers.length > 0 
    ? tiers[parseInt(formData.selectedTierIndex) || 0] 
    : { name: "Standard Package", price: startingPrice };

  const basePriceNum = parseInt(activeTier.price.replace(/[^0-9]/g, "")) || 0;

  // 2. Add Urgency Charges
  let urgencyCharge = 0;
  if (formData.urgency === "Urgent") urgencyCharge = basePriceNum * 0.20;
  if (formData.urgency === "Super Urgent") urgencyCharge = basePriceNum * 0.40;
  
  const totalPrice = basePriceNum + urgencyCharge;
  const advancePayment = totalPrice / 2;

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const today = new Date();
    const orderId = `GAS-${today.getFullYear()}${(today.getMonth()+1).toString().padStart(2,'0')}${today.getDate().toString().padStart(2,'0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`;

    const message = `🎓 *COMPLETE PROJECT ORDER* 🎓
*Order ID:* ${orderId}
*Date:* ${today.toLocaleString()}

*--- 1. PROJECT DETAILS ---*
*Type:* ${formData.projectType}
*Title:* ${formData.projectTitle}
*Subject:* ${formData.subject}
*University:* ${formData.university}
*Package/Pages:* ${activeTier.name}
*Deadline:* ${formData.deadline}
*Urgency:* ${formData.urgency}

*--- 2. CLIENT INFO ---*
*Name:* ${formData.fullName}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Location:* ${formData.city}, ${formData.country}

*--- 3. REQUIREMENTS ---*
*Language:* ${formData.language}
*Format Style:* ${formData.formatting}
*Plagiarism Report:* ${formData.plagiarismReport}
*AI-Free Content:* ${formData.aiFreeContent}
*PPT Required:* ${formData.pptRequired}

*--- 4. INSTRUCTIONS ---*
${formData.instructions || "None"}

*--- 💰 PRICE SUMMARY ---*
*Total Price:* €${totalPrice.toFixed(2)}
*Advance Payment (50%):* €${advancePayment.toFixed(2)}

Please confirm the order and share payment details.`;

    const whatsappNumber = "917305109921";
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;

    // OPEN WHATSAPP IN A NEW TAB
    window.open(whatsappUrl, "_blank");
    
    // CLOSE MODAL
    setIsModalOpen(false);
  };

  const fullScreenContent = (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.3 }}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
          className="z-[999999] overflow-y-auto bg-[#030712] w-screen h-[100dvh]"
        >
          {/* TOP NAVIGATION BAR */}
          <div className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-[#030712]/95 px-4 py-4 sm:px-6 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex items-center gap-2 rounded-xl bg-slate-800/50 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <ArrowLeft size={18} />
              <span className="hidden sm:inline">Cancel & Go Back</span>
              <span className="sm:hidden">Back</span>
            </button>
            <div className="flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 sm:px-4 text-xs font-medium text-green-400">
              <ShieldCheck size={14} />
              <span className="hidden sm:inline">100% Confidential</span>
              <span className="sm:hidden">Secure</span>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h1 className="text-3xl font-black text-white sm:text-4xl">
                Complete Project <span className="text-blue-500">Order Form</span>
              </h1>
              <p className="mt-2 text-slate-400">Fill the details below and submit. We will contact you instantly on WhatsApp.</p>
            </div>

            <form id="full-order-form" onSubmit={handleWhatsAppSubmit} className="flex flex-col gap-8 lg:flex-row lg:items-start">
              
              {/* LEFT COLUMN */}
              <div className="flex w-full flex-col gap-6 lg:w-2/3">
                
                {/* Step 1: Project Details */}
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 shadow-xl">
                  <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400"><FileText size={18} /></div>
                    <h2 className="text-xl font-bold text-white">1. Project Details</h2>
                  </div>
                  
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">Project Title <span className="text-red-500">*</span></label>
                      <input type="text" name="projectTitle" required value={formData.projectTitle} onChange={handleChange} placeholder="Enter your project title" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">Subject / Course <span className="text-red-500">*</span></label>
                      <input type="text" name="subject" required value={formData.subject} onChange={handleChange} placeholder="Enter subject or course" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">University / College</label>
                      <input type="text" name="university" value={formData.university} onChange={handleChange} placeholder="Enter university name" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">Project Type</label>
                      <input type="text" name="projectType" readOnly value={formData.projectType} className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-slate-400 outline-none cursor-not-allowed opacity-80" />
                    </div>
                    
                    {/* TIER DROPDOWN SELECTOR (REPLACES PAGE INPUT) */}
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">Package / Number of Pages <span className="text-red-500">*</span></label>
                      <select 
                        name="selectedTierIndex" 
                        value={formData.selectedTierIndex} 
                        onChange={handleChange} 
                        className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                      >
                        {tiers && tiers.length > 0 ? (
                          tiers.map((tier, idx) => (
                            <option key={idx} value={idx}>{tier.name} ({tier.price})</option>
                          ))
                        ) : (
                          <option value="0">Standard ({startingPrice})</option>
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">Deadline Date <span className="text-red-500">*</span></label>
                      <input type="date" name="deadline" required value={formData.deadline} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500 [&::-webkit-calendar-picker-indicator]:invert" />
                    </div>
                  </div>
                </div>

                {/* Step 2: Your Information */}
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 shadow-xl">
                  <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400"><User size={18} /></div>
                    <h2 className="text-xl font-bold text-white">2. Your Information</h2>
                  </div>
                  
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">Full Name <span className="text-red-500">*</span></label>
                      <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} placeholder="Enter full name" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">Email Address <span className="text-red-500">*</span></label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="email@example.com" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">WhatsApp Number <span className="text-red-500">*</span></label>
                      <input type="text" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+91 98XXXXXXXX" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">Country <span className="text-red-500">*</span></label>
                      <input type="text" name="country" required value={formData.country} onChange={handleChange} placeholder="India" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500" />
                    </div>
                  </div>
                </div>

                {/* Step 3: Requirements */}
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 shadow-xl">
                  <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400"><ListChecks size={18} /></div>
                    <h2 className="text-xl font-bold text-white">3. Project Requirements</h2>
                  </div>
                  
                  <div className="grid gap-5 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Formatting Style</label>
                      <select name="formatting" value={formData.formatting} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500">
                        <option>APA</option><option>MLA</option><option>Harvard</option><option>IEEE</option><option>Any/Standard</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Plagiarism Report?</label>
                      <select name="plagiarismReport" value={formData.plagiarismReport} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500">
                        <option>Yes</option><option>No</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">AI Free Content?</label>
                      <select name="aiFreeContent" value={formData.aiFreeContent} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500">
                        <option>Yes</option><option>No</option>
                      </select>
                    </div>
                    
                    {/* Urgency Selection */}
                    <div className="sm:col-span-3 mt-2">
                      <label className="mb-2 block text-sm font-medium text-slate-300">Urgency / Delivery Speed</label>
                      <div className="grid gap-3 sm:grid-cols-3">
                        
                        <label className={`cursor-pointer rounded-xl border p-4 transition-all ${formData.urgency === 'Normal' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 bg-[#151f32]'}`}>
                          <input type="radio" name="urgency" value="Normal" checked={formData.urgency === 'Normal'} onChange={handleChange} className="hidden" />
                          <div className="font-bold text-white text-sm">Normal Delivery</div>
                          <div className="text-xs text-slate-400 mt-1">Standard timeline</div>
                        </label>

                        <label className={`cursor-pointer rounded-xl border p-4 transition-all ${formData.urgency === 'Urgent' ? 'border-orange-500 bg-orange-500/10' : 'border-slate-700 bg-[#151f32]'}`}>
                          <input type="radio" name="urgency" value="Urgent" checked={formData.urgency === 'Urgent'} onChange={handleChange} className="hidden" />
                          <div className="font-bold text-orange-400 text-sm">Urgent (+20%)</div>
                          <div className="text-xs text-slate-400 mt-1">Early Delivery</div>
                        </label>

                        <label className={`cursor-pointer rounded-xl border p-4 transition-all ${formData.urgency === 'Super Urgent' ? 'border-red-500 bg-red-500/10' : 'border-slate-700 bg-[#151f32]'}`}>
                          <input type="radio" name="urgency" value="Super Urgent" checked={formData.urgency === 'Super Urgent'} onChange={handleChange} className="hidden" />
                          <div className="font-bold text-red-400 text-sm">Super Urgent (+40%)</div>
                          <div className="text-xs text-slate-400 mt-1">Within 24-48 Hours</div>
                        </label>

                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4: Instructions */}
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 shadow-xl">
                  <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400"><UploadCloud size={18} /></div>
                    <h2 className="text-xl font-bold text-white">4. Additional Instructions</h2>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-300">Any special instructions?</label>
                    <textarea name="instructions" rows={4} value={formData.instructions} onChange={handleChange} placeholder="Write your specific guidelines, structure, or any note here..." className="w-full resize-none rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"></textarea>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: Sticky Sidebar (Order Summary) */}
              <div className="w-full lg:sticky lg:top-24 lg:w-1/3">
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] shadow-2xl">
                  
                  {/* Summary Header */}
                  <div className="border-b border-slate-800 p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400"><MessageSquare size={18} /></div>
                      <h2 className="text-xl font-bold text-white">Order Summary</h2>
                    </div>
                  </div>

                  {/* Summary Details */}
                  <div className="p-5 sm:p-6">
                    <div className="mb-6 space-y-3 text-sm">
                      <div className="flex justify-between text-slate-300">
                        <span>Project Type</span>
                        <span className="font-semibold text-white text-right max-w-[150px] truncate">{formData.projectType}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Package Details</span>
                        <span className="font-semibold text-white">{activeTier.name}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Urgency</span>
                        <span className={`font-semibold ${formData.urgency === 'Normal' ? 'text-blue-400' : formData.urgency === 'Urgent' ? 'text-orange-400' : 'text-red-400'}`}>
                          {formData.urgency}
                        </span>
                      </div>
                    </div>

                    {/* Price Calculation */}
                    <div className="mb-6 border-t border-slate-800 pt-6 space-y-3 text-sm">
                      <h3 className="mb-4 font-bold text-white">Price Calculation</h3>
                      <div className="flex justify-between text-slate-300">
                        <span>Base Price</span>
                        <span className="text-white">€{basePriceNum.toFixed(2)}</span>
                      </div>
                      {urgencyCharge > 0 && (
                        <div className="flex justify-between text-orange-400">
                          <span>Urgency Charge</span>
                          <span>+ €{urgencyCharge.toFixed(2)}</span>
                        </div>
                      )}
                      
                      <div className="mt-4 flex items-center justify-between rounded-xl bg-blue-500/10 p-4 border border-blue-500/20">
                        <span className="font-bold text-white">Total Price</span>
                        <span className="text-2xl font-black text-blue-400">€{totalPrice.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Payment Information */}
                    <div className="mb-6 border-t border-slate-800 pt-6 text-sm">
                      <h3 className="mb-4 font-bold text-white">Payment Information</h3>
                      <div className="flex justify-between text-slate-300 mb-2">
                        <span>Advance Payment (50%)</span>
                        <span className="font-bold text-white">€{advancePayment.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Remaining Payment</span>
                        <span className="font-bold text-white">€{advancePayment.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* BIG SUBMIT BUTTON */}
                    <button
                      type="submit"
                      form="full-order-form"
                      className="group flex w-full items-center justify-center rounded-xl bg-green-600 px-6 py-4 font-bold text-white shadow-[0_10px_30px_rgba(22,163,74,0.3)] transition-all hover:scale-[1.02] hover:bg-green-500"
                    >
                      Submit via WhatsApp
                      <Send size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                    </button>
                    <p className="mt-3 text-center text-xs text-slate-500">
                      WhatsApp will open in a new tab.<br/>Your original page will remain open here.
                    </p>
                  </div>
                </div>
              </div>

            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsModalOpen(true);
        }}
        className={className}
      >
        Order Now
        <ArrowRight size={16} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
      {mounted && createPortal(fullScreenContent, document.body)}
    </>
  );
}