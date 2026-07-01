'use client';
import { useState, useEffect } from 'react';
import PopupForm from './PopupForm';

export default function HomePopupTrigger() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('avelo_popup_shown')) return;
    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem('avelo_popup_shown', '1');
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;
  return <PopupForm isOpen={isOpen} onClose={() => setIsOpen(false)} />;
}
