import React, { useState, useCallback, useEffect, useRef } from 'react';
import { X, Mail, Link2 } from 'lucide-react';
import listingData from './data/listingData';

import Navbar from './components/Navbar';
import ListingHeader from './components/ListingHeader';
import PhotoGrid from './components/PhotoGrid';
import ListingInfo from './components/ListingInfo';
import BookingWidget from './components/BookingWidget';
import ReviewsSection from './components/ReviewsSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import PhotoTourModal from './components/PhotoTourModal';
import Lightbox from './components/Lightbox';

export default function App() {
  const [listing] = useState(listingData);
  const [isSaved, setIsSaved] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('airbnb_wishlist_saved') === 'true';
    }
    return false;
  });
  const [toastMessage, setToastMessage] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);

  // Modal & Gallery Navigation State
  // activeModal: null | 'phototour' | 'lightbox'
  const [activeModal, setActiveModal] = useState(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [openedFromTour, setOpenedFromTour] = useState(false);

  const lastFocusedElementRef = useRef(null);

  // Focus restoration on modal open/close for accessibility
  useEffect(() => {
    if (activeModal) {
      lastFocusedElementRef.current = document.activeElement;
    } else {
      lastFocusedElementRef.current?.focus();
    }
  }, [activeModal]);

  // Helper toast notification
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Wishlist toggle handler
  const handleToggleSave = () => {
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);
    localStorage.setItem('airbnb_wishlist_saved', String(nextSaved));
    showToast(nextSaved ? "Saved to your Wishlist ❤️" : "Removed from Wishlist");
  };

  // Share action handler (open custom popup modal)
  const handleShare = () => {
    setShowShareModal(true);
  };

  // Open Photo Tour Modal
  const handleOpenPhotoTour = () => {
    setActiveModal('phototour');
    setOpenedFromTour(false);
  };

  // Close Photo Tour Modal
  const handleClosePhotoTour = () => {
    setActiveModal(null);
  };

  // Open Lightbox from Hero Grid or Photo Tour
  const handleOpenLightbox = (index = 0, fromTour = false) => {
    setCurrentPhotoIndex(index);
    setOpenedFromTour(fromTour);
    setActiveModal('lightbox');
  };

  // Close Lightbox (returns to Photo Tour if opened from tour, or closes)
  const handleCloseLightbox = () => {
    if (openedFromTour) {
      setActiveModal('phototour');
    } else {
      setActiveModal(null);
    }
  };

  // Next / Previous Lightbox photo handlers
  const handleNextPhoto = useCallback(() => {
    setCurrentPhotoIndex((prev) => (prev + 1) % listing.photos.length);
  }, [listing.photos.length]);

  const handlePrevPhoto = useCallback(() => {
    setCurrentPhotoIndex((prev) => (prev - 1 + listing.photos.length) % listing.photos.length);
  }, [listing.photos.length]);

  // Global window keyboard navigation listener
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if (activeModal === 'lightbox') {
        if (e.key === 'Escape') {
          e.preventDefault();
          handleCloseLightbox();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNextPhoto();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrevPhoto();
        }
      } else if (activeModal === 'phototour') {
        if (e.key === 'Escape') {
          e.preventDefault();
          handleClosePhotoTour();
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [activeModal, handleNextPhoto, handlePrevPhoto, openedFromTour]);

  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col font-sans selection:bg-[#FF385C] selection:text-white">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div 
          role="status"
          aria-live="polite"
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#222222] text-white px-5 py-3 rounded-full text-sm font-medium shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header / Navbar */}
      <Navbar onSearchClick={handleOpenPhotoTour} />

      {/* 2. Main Desktop Listing Container */}
      <main className="max-w-[1280px] mx-auto px-6 w-full flex-1">
        {/* Title, Rating & Share/Save Header */}
        <ListingHeader 
          listing={listing} 
          isSaved={isSaved} 
          onToggleSave={handleToggleSave} 
          onShare={handleShare} 
        />

        {/* 5-Photo Mosaic Hero Grid */}
        <PhotoGrid 
          photos={listing.photos} 
          onOpenPhotoTour={handleOpenPhotoTour} 
          onOpenLightbox={(idx) => handleOpenLightbox(idx, false)} 
        />

        {/* 2-Column Content Layout (7 cols details + 5 cols sticky booking widget) */}
        <div className="grid grid-cols-12 gap-16 mt-8 relative">
          {/* Left Column */}
          <div className="col-span-7">
            <ListingInfo listing={listing} />
          </div>

          {/* Right Column (Sticky Booking Card) */}
          <div className="col-span-5 relative">
            <BookingWidget listing={listing} />
          </div>
        </div>

        {/* Reviews Section */}
        <ReviewsSection listing={listing} />

        {/* Location Section */}
        <LocationSection location={listing.location} />
      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. Photo Tour Modal */}
      <PhotoTourModal
        isOpen={activeModal === 'phototour'}
        onClose={handleClosePhotoTour}
        photos={listing.photos}
        onOpenLightbox={(idx) => handleOpenLightbox(idx, true)}
        isSaved={isSaved}
        onToggleSave={handleToggleSave}
        onShare={handleShare}
      />

      {/* 5. Lightbox Modal */}
      <Lightbox
        isOpen={activeModal === 'lightbox'}
        currentIndex={currentPhotoIndex}
        photos={listing.photos}
        onClose={handleCloseLightbox}
        onNext={handleNextPhoto}
        onPrev={handlePrevPhoto}
        onSelectIndex={setCurrentPhotoIndex}
        isSaved={isSaved}
        onToggleSave={handleToggleSave}
        onShare={handleShare}
      />

      {/* Share Modal Dialog */}
      {showShareModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Share listing options"
        >
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-[#222222]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[#222222]">Share this place</h3>
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                aria-label="Close share modal"
                className="p-2 hover:bg-[#F7F7F7] rounded-full transition-colors font-bold text-lg w-9 h-9 flex items-center justify-center focus:ring-2 focus:ring-[#FF385C]"
              >
                <X className="w-5 h-5 text-[#222222]" />
              </button>
            </div>

            {/* Listing Details Mini Card */}
            <div className="flex gap-4 p-3 rounded-xl border border-[#DDDDDD] mb-6">
              <img 
                src={listing.photos[0].url} 
                alt={listing.title} 
                className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
              />
              <div className="min-w-0">
                <h4 className="font-semibold text-sm truncate text-[#222222]">{listing.title}</h4>
                <p className="text-xs text-[#717171] mt-1">★ {listing.rating} ({listing.reviewCount} reviews)</p>
                <p className="text-xs text-[#717171]">{listing.tagline}</p>
              </div>
            </div>

            {/* Sharing Options */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                    showToast("Link copied to clipboard! 📋");
                  }
                  setShowShareModal(false);
                }}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-[#DDDDDD] hover:bg-[#F7F7F7] transition-all text-sm font-semibold justify-start text-[#222222] cursor-pointer"
              >
                <Link2 className="w-5 h-5 text-[#FF385C]" />
                <span>Copy Link</span>
              </button>

              <a
                href={`mailto:?subject=Check out this listing on Airbnb!&body=I found this beautiful place: ${window.location.href}`}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-[#DDDDDD] hover:bg-[#F7F7F7] transition-all text-sm font-semibold justify-start text-[#222222] cursor-pointer"
              >
                <Mail className="w-5 h-5 text-[#FF385C]" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
                  setShowShareModal(false);
                }}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-[#DDDDDD] hover:bg-[#F7F7F7] transition-all text-sm font-semibold justify-start text-[#222222] cursor-pointer"
              >
                <svg className="w-5 h-5 fill-[#3b5998]" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
                </svg>
                <span>Facebook</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  window.open(`https://twitter.com/intent/tweet?text=Check out this listing!&url=${encodeURIComponent(window.location.href)}`, '_blank');
                  setShowShareModal(false);
                }}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-[#DDDDDD] hover:bg-[#F7F7F7] transition-all text-sm font-semibold justify-start text-[#222222] cursor-pointer"
              >
                <svg className="w-5 h-5 fill-[#1da1f2]" viewBox="0 0 24 24">
                  <path d="M23.95 4.57c-.88.39-1.83.65-2.82.77 1.02-.61 1.8-1.57 2.17-2.72-.95.56-2 .98-3.13 1.2-1-1.06-2.4-1.72-3.95-1.72-3 0-5.43 2.43-5.43 5.43 0 .42.04.84.13 1.25-4.5-.23-8.5-2.38-11.18-5.67-.47.8-.74 1.74-.74 2.74 0 1.88.95 3.54 2.4 4.5-.88-.03-1.72-.27-2.45-.67v.07c0 2.63 1.88 4.8 4.37 5.3-.46.12-.94.19-1.44.19-.35 0-.69-.03-1.03-.1.69 2.14 2.68 3.7 5.03 3.75-1.83 1.43-4.14 2.29-6.66 2.29-.43 0-.86-.03-1.29-.08 2.37 1.52 5.2 2.42 8.23 2.42 9.88 0 15.29-8.18 15.29-15.3 0-.23 0-.47-.02-.7 1.05-.76 1.96-1.7 2.68-2.77z"/>
                </svg>
                <span>Twitter</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
