"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface TripDetailsFormProps {
  onSubmit: (formattedMessage: string) => void;
}

export default function TripDetailsForm({ onSubmit }: TripDetailsFormProps) {
  const [origin, setOrigin] = useState('');
  const [transport, setTransport] = useState('');
  const [duration, setDuration] = useState('');
  const [hotels, setHotels] = useState('');
  const [dietary, setDietary] = useState('');
  const [sightseeing, setSightseeing] = useState('');
  const [returnJourney, setReturnJourney] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !transport || !duration || !hotels || !dietary || !sightseeing || !returnJourney) {
      alert("Please fill out all fields to proceed.");
      return;
    }

    const formattedMessage = `Here are my trip details:
- Origin: ${origin}
- Mode of Transportation: ${transport}
- Duration: ${duration}
- Hotel Preferences: ${hotels}
- Dietary Requests: ${dietary}
- Sightseeing Interests: ${sightseeing}
- Return Journey: ${returnJourney}`;

    onSubmit(formattedMessage);
  };

  const selectClassName = "w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.3)] text-[#E8E8E8] rounded-xl px-4 py-3 appearance-none focus:outline-none focus:border-[#C9A84C] transition-colors text-sm font-light";
  const labelClassName = "block text-[#9A9A9A] text-xs font-semibold mb-2 uppercase tracking-widest ml-1";

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full mt-6 bg-[#0A0A0A] border border-[rgba(201,168,76,0.2)] rounded-xl p-6 shadow-xl"
    >
      <h3 className="font-display text-xl text-[#C9A84C] mb-6">Trip Preferences</h3>
      <form onSubmit={handleSubmit} className="space-y-5">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClassName}>1. Starting Origin</label>
            <input
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="e.g. New York, London, Tokyo"
              className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.3)] text-[#E8E8E8] rounded-xl px-4 py-3 focus:outline-none focus:border-[#C9A84C] transition-colors text-sm font-light placeholder-[#5A5A5A]"
              required
            />
          </div>

          <div>
            <label className={labelClassName}>2. Transportation</label>
            <select value={transport} onChange={(e) => setTransport(e.target.value)} className={selectClassName} required>
              <option value="" disabled>Select transportation</option>
              <option value="Commercial">Commercial Flight</option>
              <option value="First-Class Commercial">First-Class Commercial</option>
              <option value="Private Jet">Private Jet</option>
              <option value="Train">Luxury Train (e.g. Orient Express)</option>
              <option value="Chauffeured Car">Chauffeured Car</option>
            </select>
          </div>

          <div>
            <label className={labelClassName}>3. Duration</label>
            <select value={duration} onChange={(e) => setDuration(e.target.value)} className={selectClassName} required>
              <option value="" disabled>Select duration</option>
              <option value="1-3 Days (Weekend Escapade)">1-3 Days (Weekend Escapade)</option>
              <option value="4-7 Days (Standard Leisure)">4-7 Days (Standard Leisure)</option>
              <option value="8-14 Days (Extended Journey)">8-14 Days (Extended Journey)</option>
              <option value="15+ Days (Grand Tour)">15+ Days (Grand Tour)</option>
            </select>
          </div>

          <div>
            <label className={labelClassName}>4. Hotel Preferences</label>
            <select value={hotels} onChange={(e) => setHotels(e.target.value)} className={selectClassName} required>
              <option value="" disabled>Select hotel style</option>
              <option value="Modern Luxury (e.g. Four Seasons)">Modern Luxury (e.g. Four Seasons)</option>
              <option value="Ultra-Exclusive (Aman, Rosewood)">Ultra-Exclusive (Aman, Rosewood)</option>
              <option value="Classic Elegance (e.g. Ritz-Carlton)">Classic Elegance (e.g. Ritz-Carlton)</option>
              <option value="Boutique / Historic Property">Boutique / Historic Property</option>
            </select>
          </div>

          <div>
            <label className={labelClassName}>5. Dietary Requests</label>
            <select value={dietary} onChange={(e) => setDietary(e.target.value)} className={selectClassName} required>
              <option value="" disabled>Select dietary needs</option>
              <option value="None / Open">None / Open to everything</option>
              <option value="Michelin-starred focus">Michelin-starred focus</option>
              <option value="Vegan / Plant-based">Vegan / Plant-based</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Gluten-Free">Gluten-Free</option>
              <option value="Halal">Halal</option>
              <option value="Kosher">Kosher</option>
            </select>
          </div>

          <div>
            <label className={labelClassName}>6. Sightseeing Interests</label>
            <select value={sightseeing} onChange={(e) => setSightseeing(e.target.value)} className={selectClassName} required>
              <option value="" disabled>Select primary interest</option>
              <option value="Art, History & Culture">Art, History & Culture</option>
              <option value="Nature & Adventure">Nature & Adventure</option>
              <option value="Food & Wine Tastings">Food & Wine Tastings</option>
              <option value="Pure Relaxation & Spa">Pure Relaxation & Spa</option>
              <option value="Shopping & Fashion">Shopping & Fashion</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className={labelClassName}>7. Return Journey</label>
            <select value={returnJourney} onChange={(e) => setReturnJourney(e.target.value)} className={selectClassName} required>
              <option value="" disabled>Select return transportation</option>
              <option value="Commercial">Commercial Flight</option>
              <option value="First-Class Commercial">First-Class Commercial</option>
              <option value="Private Jet">Private Jet</option>
              <option value="Train">Luxury Train</option>
            </select>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 bg-[#C9A84C] text-[#0A0A0A] font-medium tracking-wide rounded-xl hover:bg-[#E8E8E8] transition-colors shadow-[0_0_15px_rgba(201,168,76,0.2)]"
          >
            Submit Details
          </button>
        </div>
      </form>
    </motion.div>
  );
}
