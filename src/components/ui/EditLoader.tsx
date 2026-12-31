'use client';

import { useEffect } from 'react';

/** Loads the editing bar for people who are signed in at /admin. Visitors load nothing. */
export default function EditLoader() {
  useEffect(() => {
    try {
      if (!localStorage.getItem('ie3s-edit') || document.getElementById('ie3s-edit')) return;
    } catch {
      return;
    }
    const script = document.createElement('script');
    script.id = 'ie3s-edit';
    script.type = 'module';
    script.src = '/admin/live.js';
    document.head.append(script);
  }, []);
  return null;
}
