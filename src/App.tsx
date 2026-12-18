/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { HeroAndStats } from './components/HeroAndStats';
import { FounderSections } from './components/FounderSections';
import { ValueCreationSections } from './components/ValueCreationSections';
import { ApproachAndCta } from './components/ApproachAndCta';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import {
  ViewportFrame,
  ViewportPreset,
  ViewportSwitcher,
} from './components/ViewportSwitcher';
import { initInertialScroll } from './lib/motion';

export default function App() {
  const isEmbedded = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('embedded') === '1';
  }, []);

  const [viewportPreset, setViewportPreset] = useState<ViewportPreset>('live');
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<string | undefined>(
    undefined
  );

  const showFramedPreview = !isEmbedded && viewportPreset !== 'live';

  useEffect(() => {
    if (showFramedPreview) return;
    return initInertialScroll();
  }, [showFramedPreview]);

  const handleOpenContact = (topic?: string) => {
    setContactTopic(topic);
    setContactOpen(true);
  };

  return (
    <>
      {showFramedPreview ? (
        <ViewportFrame width={viewportPreset} />
      ) : (
        <div className="min-h-screen bg-[#FBF7F1] text-[#1C352D]">
          <Header onOpenContact={handleOpenContact} />
          <main>
            <HeroAndStats />
            <FounderSections />
            <ValueCreationSections onOpenContact={handleOpenContact} />
            <ApproachAndCta onOpenContact={handleOpenContact} />
          </main>
          <Footer onOpenContact={handleOpenContact} />
          <ContactModal
            isOpen={contactOpen}
            initialTopic={contactTopic}
            onClose={() => setContactOpen(false)}
          />
        </div>
      )}

      {!isEmbedded && (
        <ViewportSwitcher
          preset={viewportPreset}
          onChange={setViewportPreset}
        />
      )}
    </>
  );
}
