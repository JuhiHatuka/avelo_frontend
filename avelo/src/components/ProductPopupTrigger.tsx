'use client';
import { useState, useEffect } from 'react';
import PopupForm from './PopupForm';

export default function ProductPopupTrigger() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  return <PopupForm isOpen={isOpen} onClose={() => setIsOpen(false)} />;
}
