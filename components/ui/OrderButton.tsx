"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, FileText, User, ListChecks, MessageSquare, 
  ShieldCheck, Send, CheckCircle2, Lock, Clock, HelpCircle, 
  CreditCard, Tag, GraduationCap, Award, Headphones, Zap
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

  // --- COUPON STATE VARIABLES ---
  const [couponInput, setCouponInput] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponStatus, setCouponStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: "" });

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
    selectedTierIndex: "0",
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
    
    // Reset coupon if they change tier or urgency to avoid calculation errors
    if (e.target.name === 'selectedTierIndex' || e.target.name === 'urgency') {
      setAppliedDiscount(0);
      setCouponInput("");
      setCouponStatus({ type: null, message: "" });
    }
  };

  // --- Live Price Calculation ---
  const activeTier = tiers && tiers.length > 0 
    ? tiers[parseInt(formData.selectedTierIndex) || 0] 
    : { name: "Standard Package", price: startingPrice };

  const basePriceNum = parseInt(activeTier.price.replace(/[^0-9]/g, "")) || 0;

  // Add Urgency Charges
  let urgencyCharge = 0;
  let urgencyPercentage = "0%";
  if (formData.urgency === "Urgent") {
    urgencyCharge = basePriceNum * 0.20;
    urgencyPercentage = "20%";
  }
  if (formData.urgency === "Super Urgent") {
    urgencyCharge = basePriceNum * 0.40;
    urgencyPercentage = "40%";
  }
  
  const subTotal = basePriceNum + urgencyCharge;
  const totalPrice = Math.max(0, subTotal - appliedDiscount);
  const advancePayment = totalPrice / 2;

  // --- COUPON APPLY LOGIC WITH 10 SECRET COUPONS ---
  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    
    if (!code) {
      setCouponStatus({ type: 'error', message: "Please enter a coupon code." });
      return;
    }

    let discountValue = 0;
    let successMessage = "";

    switch (code) {
      // Percentage Discounts
      case "WELCOME10":
        discountValue = subTotal * 0.10;
        successMessage = "10% Welcome Discount applied!";
        break;
      case "STUDENT15":
        discountValue = subTotal * 0.15;
        successMessage = "15% Student Discount applied!";
        break;
      case "EXAM30":
        discountValue = subTotal * 0.30;
        successMessage = "30% Massive Exam Discount applied!";
        break;
      case "GLOBAL5":
        discountValue = subTotal * 0.05;
        successMessage = "5% Extra Discount applied!";
        break;
      case "BONUS12":
        discountValue = subTotal * 0.12;
        successMessage = "12% Bonus Discount applied!";
        break;
      
      // Flat Discounts
      case "FLAT20":
        discountValue = 20;
        successMessage = "€20 Flat discount applied!";
        break;
      case "SAVE50":
        discountValue = 50;
        successMessage = "€50 Huge discount applied!";
        break;
      case "THESIS25":
        discountValue = 25;
        successMessage = "€25 Thesis special discount applied!";
        break;
      case "FIRSTORDER":
        discountValue = 15;
        successMessage = "€15 First Order discount applied!";
        break;
      case "PROMO10":
        discountValue = 10;
        successMessage = "€10 Promo discount applied!";
        break;

      default:
        setAppliedDiscount(0);
        setCouponStatus({ type: 'error', message: "Invalid or expired coupon code." });
        return;
    }

    // Ensure discount doesn't make total price negative
    if (discountValue > subTotal) {
      discountValue = subTotal;
    }

    setAppliedDiscount(discountValue);
    setCouponStatus({ type: 'success', message: successMessage });
  };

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
*Department:* ${formData.department || "N/A"}
*University:* ${formData.university}
*Semester:* ${formData.semester || "N/A"}
*Package:* ${activeTier.name}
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
*References Required:* ${formData.referenceRequired}
*Plagiarism Report:* ${formData.plagiarismReport}
*AI-Free Content:* ${formData.aiFreeContent}
*Source Code:* ${formData.sourceCode}
*PPT Required:* ${formData.pptRequired}
*Viva Questions:* ${formData.vivaQuestions}

*--- 4. INSTRUCTIONS ---*
${formData.instructions || "None"}

*--- 💰 PRICE SUMMARY ---*
*Subtotal:* €${subTotal.toFixed(2)}
*Discount Applied:* -€${appliedDiscount.toFixed(2)} ${appliedDiscount > 0 ? `(Code: ${couponInput.toUpperCase()})` : ""}
*Total Price:* €${totalPrice.toFixed(2)}
*Advance Payment (50%):* €${advancePayment.toFixed(2)}

Please confirm the order and share payment details.`;

    const whatsappNumber = "917305109921";
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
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
          className="z-[999999] overflow-y-auto bg-[#030712] w-screen h-[100dvh] font-sans"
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
              <span className="hidden sm:inline">100% Confidential. Your info is safe.</span>
              <span className="sm:hidden">Secure</span>
            </div>
          </div>

          {/* MAIN CONTENT CONTAINER */}
          <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
            
            {/* Header & Stepper */}
            <div className="mb-8">
              <h1 className="text-3xl font-black text-white sm:text-4xl">
                Complete Project <span className="text-blue-500">Order Form</span>
              </h1>
              <p className="mt-2 text-sm text-slate-400">Fill the details below and submit. We will contact you on WhatsApp.</p>
              
              {/* Stepper matching image */}
              <div className="hidden md:flex items-center gap-4 mt-8 text-sm font-medium text-slate-500 w-full max-w-4xl">
                <div className="flex items-center gap-2 text-blue-400">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white text-xs">1</span>
                  Project Details
                </div>
                <div className="flex-1 border-t border-dashed border-slate-700"></div>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-600 text-xs">2</span>
                  Your Information
                </div>
                <div className="flex-1 border-t border-dashed border-slate-700"></div>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-600 text-xs">3</span>
                  Requirements
                </div>
                <div className="flex-1 border-t border-dashed border-slate-700"></div>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-600 text-xs">4</span>
                  Review & Submit
                </div>
              </div>
            </div>

            <form id="full-order-form" onSubmit={handleWhatsAppSubmit} className="flex flex-col gap-6 lg:flex-row lg:items-start">
              
              {/* LEFT COLUMN: FORM SECTIONS */}
              <div className="flex w-full flex-col gap-6 lg:w-2/3">
                
                {/* 1. Project Details */}
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 shadow-xl">
                  <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
                    <FileText size={20} className="text-blue-500" />
                    <h2 className="text-lg font-bold text-white">1. Project Details</h2>
                  </div>
                  
                  <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Project Title <span className="text-red-500">*</span></label>
                      <input type="text" name="projectTitle" required value={formData.projectTitle} onChange={handleChange} placeholder="Enter your project title" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Subject / Course <span className="text-red-500">*</span></label>
                      <input type="text" name="subject" required value={formData.subject} onChange={handleChange} placeholder="Enter subject or course" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Department <span className="text-red-500">*</span></label>
                      <input type="text" name="department" required value={formData.department} onChange={handleChange} placeholder="e.g. Computer Science" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors" />
                    </div>
                    
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">University / College Name <span className="text-red-500">*</span></label>
                      <input type="text" name="university" required value={formData.university} onChange={handleChange} placeholder="Enter university name" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Semester / Year <span className="text-red-500">*</span></label>
                      <input type="text" name="semester" required value={formData.semester} onChange={handleChange} placeholder="e.g. 4th Semester" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Project Type <span className="text-red-500">*</span></label>
                      <input type="text" name="projectType" readOnly value={formData.projectType} className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-slate-400 outline-none cursor-not-allowed opacity-80" />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Number of Pages / Package <span className="text-red-500">*</span></label>
                      <select name="selectedTierIndex" value={formData.selectedTierIndex} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors appearance-none">
                        {tiers && tiers.length > 0 ? (
                          tiers.map((tier, idx) => (
                            <option key={idx} value={idx}>{tier.name} ({tier.price})</option>
                          ))
                        ) : (
                          <option value="0">Standard Package ({startingPrice})</option>
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Deadline / Delivery Date <span className="text-red-500">*</span></label>
                      <input type="date" name="deadline" required value={formData.deadline} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors [&::-webkit-calendar-picker-indicator]:invert" />
                    </div>
                    
                    {/* Help Box */}
                    <div className="flex items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/10 p-3">
                      <div>
                        <h4 className="text-xs font-bold text-green-400">Need Help?</h4>
                        <p className="text-[10px] text-slate-300 mt-0.5">Chat with us on WhatsApp for custom requirements.</p>
                      </div>
                      <div className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                        <MessageSquare size={16} />
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-[11px] text-red-400">* Fields are mandatory</p>
                </div>

                {/* 2. Your Information */}
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 shadow-xl">
                  <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
                    <User size={20} className="text-blue-500" />
                    <h2 className="text-lg font-bold text-white">2. Your Information</h2>
                  </div>
                  
                  <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Full Name <span className="text-red-500">*</span></label>
                      <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} placeholder="Enter full name" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Email <span className="text-red-500">*</span></label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="Enter email address" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">WhatsApp Number <span className="text-red-500">*</span></label>
                      <div className="flex w-full rounded-xl border border-slate-700 bg-[#151f32] overflow-hidden focus-within:border-blue-500 transition-colors">
                        <div className="flex items-center justify-center bg-slate-800 px-3 border-r border-slate-700 text-sm">
                          🌍
                        </div>
                        <input type="text" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+91 98XXXXXXXX" className="w-full bg-transparent px-4 py-2.5 text-sm text-white outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">Country <span className="text-red-500">*</span></label>
                      <input type="text" name="country" required value={formData.country} onChange={handleChange} placeholder="Select your country" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400">City <span className="text-red-500">*</span></label>
                      <input type="text" name="city" required value={formData.city} onChange={handleChange} placeholder="Enter your city" className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors" />
                    </div>
                  </div>
                </div>

                {/* 3. Requirements */}
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 shadow-xl">
                  <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
                    <ListChecks size={20} className="text-blue-500" />
                    <h2 className="text-lg font-bold text-white">3. Project Requirements</h2>
                  </div>
                  
                  <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
                    {/* Selects */}
                    {[
                      { label: "Project Language", name: "language", options: ["English", "Spanish", "French", "German", "Other"] },
                      { label: "Formatting Style", name: "formatting", options: ["APA", "MLA", "Harvard", "IEEE", "Chicago", "Any/Standard"] },
                      { label: "Reference Required?", name: "referenceRequired", options: ["Select option", "Yes", "No"] },
                      { label: "Plagiarism Report Required?", name: "plagiarismReport", options: ["Select option", "Yes", "No"] },
                      { label: "AI Free Content Required?", name: "aiFreeContent", options: ["Select option", "Yes", "No"] },
                      { label: "Source Code Required?", name: "sourceCode", options: ["Select option", "Yes", "No", "N/A"] },
                      { label: "PPT Required?", name: "pptRequired", options: ["Select option", "Yes", "No"] },
                      { label: "Viva Questions Required?", name: "vivaQuestions", options: ["Select option", "Yes", "No"] },
                    ].map((field, idx) => (
                      <div key={idx}>
                        <label className="mb-1.5 block text-xs font-medium text-slate-400">{field.label} <span className="text-red-500">*</span></label>
                        <select name={field.name} value={(formData as any)[field.name]} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-[#151f32] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition-colors appearance-none">
                          {field.options.map(opt => <option key={opt}>{opt}</option>)}
                        </select>
                      </div>
                    ))}

                    {/* Urgency Selection */}
                    <div className="sm:col-span-2 md:col-span-3 mt-2">
                      <label className="mb-2 block text-xs font-medium text-slate-400">Urgency</label>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <label className={`flex items-center gap-3 cursor-pointer rounded-xl border p-3.5 transition-all ${formData.urgency === 'Normal' ? 'border-green-500 bg-green-500/10' : 'border-slate-700 bg-[#151f32]'}`}>
                          <input type="radio" name="urgency" value="Normal" checked={formData.urgency === 'Normal'} onChange={handleChange} className="hidden" />
                          <div className={`flex h-5 w-5 items-center justify-center rounded-full ${formData.urgency === 'Normal' ? 'bg-green-500 text-white' : 'bg-slate-700 text-transparent'}`}>
                            <CheckCircle2 size={14} />
                          </div>
                          <div>
                            <div className="font-bold text-white text-sm">Normal</div>
                            <div className="text-[10px] text-slate-400">Standard Delivery</div>
                          </div>
                        </label>

                        <label className={`flex items-center gap-3 cursor-pointer rounded-xl border p-3.5 transition-all ${formData.urgency === 'Urgent' ? 'border-orange-500 bg-orange-500/10' : 'border-slate-700 bg-[#151f32]'}`}>
                          <input type="radio" name="urgency" value="Urgent" checked={formData.urgency === 'Urgent'} onChange={handleChange} className="hidden" />
                          <div className={`flex h-5 w-5 items-center justify-center rounded-full ${formData.urgency === 'Urgent' ? 'bg-orange-500 text-white' : 'bg-slate-700 text-transparent'}`}>
                            <Clock size={14} />
                          </div>
                          <div>
                            <div className="font-bold text-orange-400 text-sm">Urgent (+20%)</div>
                            <div className="text-[10px] text-slate-400">Early Delivery</div>
                          </div>
                        </label>

                        <label className={`flex items-center gap-3 cursor-pointer rounded-xl border p-3.5 transition-all ${formData.urgency === 'Super Urgent' ? 'border-red-500 bg-red-500/10' : 'border-slate-700 bg-[#151f32]'}`}>
                          <input type="radio" name="urgency" value="Super Urgent" checked={formData.urgency === 'Super Urgent'} onChange={handleChange} className="hidden" />
                          <div className={`flex h-5 w-5 items-center justify-center rounded-full ${formData.urgency === 'Super Urgent' ? 'bg-red-500 text-white' : 'bg-slate-700 text-transparent'}`}>
                            <Zap size={14} />
                          </div>
                          <div>
                            <div className="font-bold text-red-400 text-sm">Super Urgent (+40%)</div>
                            <div className="text-[10px] text-slate-400">Within 24-48 Hours</div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Instructions */}
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 shadow-xl mb-4">
                  <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
                    <FileText size={20} className="text-blue-500" />
                    <h2 className="text-lg font-bold text-white">4. Additional Instructions</h2>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-400">Any special instructions for your project</label>
                    <textarea name="instructions" rows={4} maxLength={1000} value={formData.instructions} onChange={handleChange} placeholder="Write your instructions here..." className="w-full resize-none rounded-xl border border-slate-700 bg-[#151f32] px-4 py-3 text-sm text-white outline-none focus:border-blue-500 transition-colors"></textarea>
                    <p className="mt-1 text-right text-[10px] text-slate-500">{formData.instructions.length} / 1000 characters</p>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: Order Summary Sidebar */}
              <div className="w-full lg:sticky lg:top-24 lg:w-1/3 flex flex-col gap-6">
                
                {/* Order Summary Box */}
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] shadow-2xl p-6">
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-4 mb-4">
                    <ListChecks size={18} className="text-blue-500" />
                    <h2 className="text-lg font-bold text-blue-400">Order Summary</h2>
                  </div>

                  <div className="space-y-4 text-sm mb-6 border-b border-slate-800 pb-6">
                    <div className="flex justify-between items-center text-slate-300">
                      <span>Project Type</span>
                      <span className="rounded bg-blue-500/10 px-2 py-1 text-xs text-blue-400 border border-blue-500/20">{formData.projectType}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Package Selected</span>
                      <span className="font-medium text-white">{activeTier.name}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Urgency</span>
                      <span className="font-medium text-white">{formData.urgency} Delivery</span>
                    </div>
                  </div>

                  {/* Price Calculation */}
                  <h3 className="text-blue-400 font-bold mb-4 text-sm">Price Calculation</h3>
                  <div className="space-y-3 text-sm mb-6 border-b border-slate-800 pb-6">
                    <div className="flex justify-between text-slate-300">
                      <span>Base Price ({activeTier.name})</span>
                      <span className="font-medium text-white">€{basePriceNum.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Urgency Charges ({urgencyPercentage})</span>
                      <span className="font-medium text-white">€{urgencyCharge.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Discount (Coupon)</span>
                      <span className="font-medium text-green-400">- €{appliedDiscount.toFixed(2)}</span>
                    </div>
                    
                    {/* Total Price Block */}
                    <div className="mt-4 rounded-xl bg-slate-900 border border-slate-800 p-4 text-center">
                      <p className="text-xs text-slate-400 mb-1">Total Price</p>
                      <p className="text-3xl font-black text-white">€{totalPrice.toFixed(2)}</p>
                    </div>
                  </div>

                  {/* Coupon Code Block */}
                  <div className="mb-6 border-b border-slate-800 pb-6">
                    <label className="mb-2 block text-xs font-medium text-slate-400">Have a Coupon Code?</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Enter coupon code" 
                        className="w-full rounded-lg border border-slate-700 bg-[#151f32] px-3 py-2 text-sm text-white outline-none focus:border-blue-500 transition-colors" 
                      />
                      <button 
                        type="button" 
                        onClick={handleApplyCoupon}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
                      >
                        Apply
                      </button>
                    </div>
                    {/* Success/Error Message */}
                    {couponStatus.message && (
                      <p className={`mt-2 text-xs font-medium ${couponStatus.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                        {couponStatus.message}
                      </p>
                    )}
                  </div>

                  {/* Payment Information */}
                  <h3 className="text-blue-400 font-bold mb-4 text-sm">Payment Information</h3>
                  <div className="space-y-3 text-sm mb-6">
                    <div className="flex justify-between text-slate-300">
                      <span>Total Price</span>
                      <span className="font-medium text-white">€{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Advance Payment (50%)</span>
                      <span className="font-medium text-white">€{advancePayment.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Remaining Payment</span>
                      <span className="font-medium text-white">€{advancePayment.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="mb-6">
                    <p className="mb-3 text-xs text-slate-400">Payment Methods</p>
                    <div className="flex gap-2">
                      <div className="flex h-8 flex-1 items-center justify-center rounded border border-slate-700 bg-white text-xs font-bold text-blue-800">PayPal</div>
                      <div className="flex h-8 flex-1 items-center justify-center rounded border border-slate-700 bg-[#635BFF] text-xs font-bold text-white">Stripe</div>
                      <div className="flex h-8 flex-1 flex-col items-center justify-center rounded border border-slate-700 bg-slate-800 text-[9px] font-semibold text-white leading-tight">
                        <CreditCard size={12} className="mb-0.5" />
                        Bank Transfer
                      </div>
                    </div>
                  </div>

                  {/* How it works */}
                  <div className="mb-6 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
                    <h4 className="mb-2 flex items-center gap-2 text-xs font-bold text-yellow-500"><HelpCircle size={14} /> How it Works?</h4>
                    <ul className="space-y-1.5 text-[11px] text-slate-300">
                      <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-400" /> Fill the form with correct details</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-400" /> Click on Submit via WhatsApp</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-400" /> We will receive your details instantly</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-400" /> Our team will contact you shortly</li>
                    </ul>
                  </div>

                  {/* Safe Data Box */}
                  <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
                    <ShieldCheck size={28} className="text-green-500 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-white">Your Data is Safe</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">We never share your information with anyone. 100% Confidential.</p>
                    </div>
                  </div>

                  {/* Big Submit Button */}
                  <button
                    type="submit"
                    form="full-order-form"
                    className="group flex w-full flex-col items-center justify-center rounded-xl bg-green-600 px-4 py-3 font-bold text-white shadow-[0_10px_30px_rgba(22,163,74,0.3)] transition-all hover:scale-[1.02] hover:bg-green-500"
                  >
                    <div className="flex items-center gap-2 text-base">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WA" className="h-5 w-5" />
                      Submit via WhatsApp
                    </div>
                    <span className="text-[10px] font-normal mt-0.5 opacity-80">Send Order Details on WhatsApp</span>
                  </button>

                  <p className="mt-4 flex items-center justify-center gap-2 text-center text-[10px] text-slate-500">
                    <Lock size={12} /> You will be redirected to WhatsApp.<br/>Please click Send to complete your order.
                  </p>
                </div>
              </div>

            </form>

            {/* BOTTOM TRUST BADGES (Footer) */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-800 pt-8 pb-12">
              <div className="flex items-center gap-3">
                <ShieldCheck size={24} className="text-green-500" />
                <div>
                  <h5 className="text-xs font-bold text-white">100% Plagiarism Free</h5>
                  <p className="text-[10px] text-slate-400">Unique & Original Content</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap size={24} className="text-blue-500" />
                <div>
                  <h5 className="text-xs font-bold text-white">On-Time Delivery</h5>
                  <p className="text-[10px] text-slate-400">Before the Deadline</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Award size={24} className="text-blue-400" />
                <div>
                  <h5 className="text-xs font-bold text-white">Quality Work</h5>
                  <p className="text-[10px] text-slate-400">Best in Class Quality</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Headphones size={24} className="text-blue-600" />
                <div>
                  <h5 className="text-xs font-bold text-white">24/7 Support</h5>
                  <p className="text-[10px] text-slate-400">We are here to help</p>
                </div>
              </div>
            </div>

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
        <ArrowLeft size={16} className="ml-2 rotate-180 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
      {mounted && createPortal(fullScreenContent, document.body)}
    </>
  );
}