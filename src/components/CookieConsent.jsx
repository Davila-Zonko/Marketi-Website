import { useState, useEffect } from 'react';
import { Cookie, X, Check, Settings, ChevronDown, ChevronUp } from 'lucide-react';

const COOKIE_STORAGE_KEY = 'marketi-cookie-consent';

const defaultPreferences = {
  essential: true,    // always required
  analytics: false,
  functional: false,
  advertising: false,
};

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState(defaultPreferences);

  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!saved) {
      setVisible(true);
    } else {
      try {
        setPreferences({ ...defaultPreferences, ...JSON.parse(saved) });
      } catch {
        setVisible(true);
      }
    }
  }, []);

  const saveConsent = (prefs) => {
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(prefs));
    setPreferences(prefs);
    setVisible(false);
    setShowDetails(false);
  };

  const acceptAll = () => {
    saveConsent({ essential: true, analytics: true, functional: true, advertising: true });
  };

  const acceptNecessary = () => {
    saveConsent(defaultPreferences);
  };

  const savePreferences = () => {
    saveConsent(preferences);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6">
      <div className="max-w-4xl mx-auto card-premium rounded-2xl shadow-2xl border border-gold/20 p-5 md:p-6 animate-slide-up">
        <div className="flex items-start gap-4">
          <div className="hidden sm:flex w-10 h-10 rounded-xl bg-gold-gradient items-center justify-center shrink-0 shadow-glow">
            <Cookie size={20} className="text-navy" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3 mb-2">
              <h3 className="font-serif font-semibold text-navy dark:text-slate-100 text-lg">🍪 Cookie preferences</h3>
            </div>
            <p className="text-sm text-ink-soft dark:text-slate-400 leading-relaxed">
              Marketi uses cookies to enhance your experience, analyse traffic, and deliver personalised content.
              You can choose which types of cookies to accept.
            </p>

            {/* Toggle details */}
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="inline-flex items-center gap-1 text-xs font-medium text-gold-rich hover:text-gold transition-colors mt-3"
            >
              {showDetails ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {showDetails ? 'Hide details' : 'Manage cookies'}
            </button>

            {showDetails && (
              <div className="mt-4 space-y-3 border-t border-gold/10 pt-4">
                {/* Essential (locked) */}
                <div className="flex items-center justify-between py-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <b className="text-sm text-navy dark:text-slate-200">Essential</b>
                      <span className="text-[10px] font-mono uppercase bg-green/10 text-green px-2 py-0.5 rounded-full">Always active</span>
                    </div>
                    <p className="text-xs text-ink-soft dark:text-slate-400 mt-0.5">Required for basic site functionality like navigation and account security.</p>
                  </div>
                  <div className="w-11 h-6 rounded-full bg-navy/30 flex items-center justify-center">
                    <span className="w-5 h-5 bg-white rounded-full shadow-sm" />
                  </div>
                </div>

                {/* Analytics */}
                <label className="flex items-center justify-between py-2 cursor-pointer group">
                  <div>
                    <b className="text-sm text-navy dark:text-slate-200 group-hover:text-gold transition-colors">Analytics</b>
                    <p className="text-xs text-ink-soft dark:text-slate-400 mt-0.5">Help us understand how visitors interact with the site so we can improve.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreferences((p) => ({ ...p, analytics: !p.analytics }))}
                    className={`w-11 h-6 rounded-full relative transition-colors shrink-0 ${preferences.analytics ? 'bg-navy' : 'bg-navy/20'}`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${preferences.analytics ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </label>

                {/* Functional */}
                <label className="flex items-center justify-between py-2 cursor-pointer group">
                  <div>
                    <b className="text-sm text-navy dark:text-slate-200 group-hover:text-gold transition-colors">Functional</b>
                    <p className="text-xs text-ink-soft dark:text-slate-400 mt-0.5">Enable enhanced features like remembering your preferences and chat history.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreferences((p) => ({ ...p, functional: !p.functional }))}
                    className={`w-11 h-6 rounded-full relative transition-colors shrink-0 ${preferences.functional ? 'bg-navy' : 'bg-navy/20'}`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${preferences.functional ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </label>

                {/* Advertising */}
                <label className="flex items-center justify-between py-2 cursor-pointer group">
                  <div>
                    <b className="text-sm text-navy dark:text-slate-200 group-hover:text-gold transition-colors">Advertising</b>
                    <p className="text-xs text-ink-soft dark:text-slate-400 mt-0.5">Allow us to show relevant ads and measure their performance.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreferences((p) => ({ ...p, advertising: !p.advertising }))}
                    className={`w-11 h-6 rounded-full relative transition-colors shrink-0 ${preferences.advertising ? 'bg-navy' : 'bg-navy/20'}`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${preferences.advertising ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </label>

                <div className="flex gap-3 pt-2">
                  <button onClick={savePreferences} className="btn-gold text-sm py-2.5 px-5 justify-center">
                    <Check size={15} /> Save preferences
                  </button>
                  <button onClick={acceptAll} className="btn-gold text-sm py-2.5 px-5 justify-center">
                    Accept all
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {!showDetails && (
          <div className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t border-gold/10">
            <button onClick={acceptAll} className="btn-gold text-sm py-2.5 px-5">
              <Check size={15} /> Accept all
            </button>
            <button onClick={acceptNecessary} className="btn-gold text-sm py-2.5 px-5">
              <X size={15} /> Reject all
            </button>
            <button
              onClick={() => setShowDetails(true)}
              className="btn-gold text-sm py-2.5 px-5"
            >
              <Settings size={15} /> Manage cookies
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

