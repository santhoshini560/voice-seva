import { useEffect, useMemo, useRef, useState } from "react";

const API_BASE = "/api";

const translations = {
  en: {
    tagline: "Electricity services, simply spoken.",
    welcome: "Hello! I’m Voice Seva. I can help you check your electricity bill.",
    language: "Choose your language",
    consumer: "Consumer number",
    placeholder: "Enter your 9-digit consumer number",
    fetch: "Check my bill",
    mic: "Start speaking",
    stop: "Stop listening",
    billTitle: "Your electricity bill",
    provider: "Electricity provider",
    month: "Billing month",
    due: "Due date",
    amount: "Amount due",
    pay: "Pay now (demo)",
    confirm: "I confirm this simulated payment",
    payConfirm: "Confirm payment",
    cancel: "Cancel",
    receipt: "Payment receipt",
    success: "Demo payment successful!",
    demo: "Demo only — no real money is transferred.",
    help: "Try saying",
    sample: "My consumer number is 123456789",
    listening: "Listening… speak clearly",
    unsupported: "Voice input is not available in this browser. You can type your request below.",
    noise: "I couldn’t hear that clearly. Please move closer to the microphone or type your consumer number.",
    heard: "I heard",
    confirmNumber: "Is this consumer number correct?",
    yes: "Yes, that is correct",
    no: "No, try again",
    error: "Something went wrong. Please try again.",
    notFound: "No demo bill found. Try one of the sample numbers below.",
    samples: "Sample consumer numbers",
    reset: "Start a new check",
    status: "Status",
    transaction: "Transaction reference",
    privacy: "Use only the sample numbers in this prototype. Do not enter real account or payment information.",
    textFallback: "Voice not working? Type here",
    send: "Send",
    steps: ["Language", "Consumer number", "Bill details", "Payment"],
    ready: "Ready to help",
    voiceHint: "Tap the microphone and speak in Telugu, Hindi or English."
  },
  te: {
    tagline: "విద్యుత్ సేవలు ఇప్పుడు మీ మాటల్లోనే.",
    welcome: "నమస్కారం! నేను వాయిస్ సేవ. మీ విద్యుత్ బిల్లును తెలుసుకోవడంలో సహాయం చేస్తాను.",
    language: "మీ భాషను ఎంచుకోండి",
    consumer: "కన్స్యూమర్ నంబర్",
    placeholder: "9 అంకెల కన్స్యూమర్ నంబర్ నమోదు చేయండి",
    fetch: "నా బిల్లు చూడండి",
    mic: "మాట్లాడటం ప్రారంభించండి",
    stop: "వినడం ఆపండి",
    billTitle: "మీ విద్యుత్ బిల్లు",
    provider: "విద్యుత్ సంస్థ",
    month: "బిల్లు నెల",
    due: "చివరి తేదీ",
    amount: "చెల్లించవలసిన మొత్తం",
    pay: "ఇప్పుడు చెల్లించండి (డెమో)",
    confirm: "ఈ డెమో చెల్లింపును నిర్ధారిస్తున్నాను",
    payConfirm: "చెల్లింపును నిర్ధారించండి",
    cancel: "రద్దు చేయండి",
    receipt: "చెల్లింపు రసీదు",
    success: "డెమో చెల్లింపు విజయవంతమైంది!",
    demo: "ఇది డెమో మాత్రమే — నిజమైన డబ్బు బదిలీ కాదు.",
    help: "ఇలా చెప్పండి",
    sample: "నా కన్స్యూమర్ నంబర్ 123456789",
    listening: "వింటున్నాను… స్పష్టంగా మాట్లాడండి",
    unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. దయచేసి కింద టైప్ చేయండి.",
    noise: "మీ మాట స్పష్టంగా వినిపించలేదు. మైక్రోఫోన్ దగ్గరగా మాట్లాడండి లేదా నంబర్ టైప్ చేయండి.",
    heard: "నేను విన్నది",
    confirmNumber: "ఈ కన్స్యూమర్ నంబర్ సరైనదేనా?",
    yes: "అవును, సరైనదే",
    no: "కాదు, మళ్లీ ప్రయత్నించండి",
    error: "సమస్య ఏర్పడింది. మళ్లీ ప్రయత్నించండి.",
    notFound: "డెమో బిల్లు కనబడలేదు. కింద ఉన్న నమూనా నంబర్లను ప్రయత్నించండి.",
    samples: "నమూనా కన్స్యూమర్ నంబర్లు",
    reset: "కొత్తగా ప్రారంభించండి",
    status: "స్థితి",
    transaction: "లావాదేవీ నంబర్",
    privacy: "ఈ నమూనా యాప్‌లో ఇచ్చిన డెమో నంబర్లనే ఉపయోగించండి. నిజమైన ఖాతా లేదా చెల్లింపు వివరాలు ఇవ్వవద్దు.",
    textFallback: "వాయిస్ పని చేయడంలేదా? ఇక్కడ టైప్ చేయండి",
    send: "పంపండి",
    steps: ["భాష", "కన్స్యూమర్ నంబర్", "బిల్లు వివరాలు", "చెల్లింపు"],
    ready: "సహాయం చేయడానికి సిద్ధంగా ఉంది",
    voiceHint: "మైక్రోఫోన్ నొక్కి తెలుగు, హిందీ లేదా ఇంగ్లీష్‌లో మాట్లాడండి."
  },
  hi: {
    tagline: "बिजली सेवाएँ, आपकी आवाज़ में।",
    welcome: "नमस्ते! मैं वॉइस सेवा हूँ। मैं आपका बिजली बिल देखने में मदद कर सकता हूँ।",
    language: "अपनी भाषा चुनें",
    consumer: "उपभोक्ता नंबर",
    placeholder: "9 अंकों का उपभोक्ता नंबर दर्ज करें",
    fetch: "मेरा बिल देखें",
    mic: "बोलना शुरू करें",
    stop: "सुनना बंद करें",
    billTitle: "आपका बिजली बिल",
    provider: "बिजली प्रदाता",
    month: "बिल का महीना",
    due: "अंतिम तारीख",
    amount: "देय राशि",
    pay: "अभी भुगतान करें (डेमो)",
    confirm: "मैं इस डेमो भुगतान की पुष्टि करता/करती हूँ",
    payConfirm: "भुगतान की पुष्टि करें",
    cancel: "रद्द करें",
    receipt: "भुगतान रसीद",
    success: "डेमो भुगतान सफल हुआ!",
    demo: "यह केवल डेमो है — कोई वास्तविक पैसा नहीं भेजा गया।",
    help: "ऐसा बोलकर देखें",
    sample: "मेरा उपभोक्ता नंबर 123456789 है",
    listening: "सुन रहा हूँ… साफ़ बोलें",
    unsupported: "इस ब्राउज़र में आवाज़ से इनपुट उपलब्ध नहीं है। कृपया नीचे टाइप करें।",
    noise: "आवाज़ साफ़ नहीं आई। माइक्रोफ़ोन के पास बोलें या नंबर टाइप करें।",
    heard: "मैंने यह सुना",
    confirmNumber: "क्या यह उपभोक्ता नंबर सही है?",
    yes: "हाँ, सही है",
    no: "नहीं, फिर कोशिश करें",
    error: "कुछ गलत हुआ। कृपया फिर कोशिश करें।",
    notFound: "डेमो बिल नहीं मिला। नीचे दिए गए नमूना नंबर आज़माएँ।",
    samples: "नमूना उपभोक्ता नंबर",
    reset: "नई जाँच शुरू करें",
    status: "स्थिति",
    transaction: "लेन-देन संदर्भ",
    privacy: "इस प्रोटोटाइप में केवल नमूना नंबर इस्तेमाल करें। असली खाता या भुगतान जानकारी न डालें।",
    textFallback: "आवाज़ काम नहीं कर रही? यहाँ लिखें",
    send: "भेजें",
    steps: ["भाषा", "उपभोक्ता नंबर", "बिल विवरण", "भुगतान"],
    ready: "मदद के लिए तैयार",
    voiceHint: "माइक्रोफ़ोन दबाएँ और तेलुगु, हिंदी या अंग्रेज़ी में बोलें।"
  }
};

function getSpeechLocale(language) {
  return { en: "en-IN", te: "te-IN", hi: "hi-IN" }[language] || "en-IN";
}

function digitsFromText(value) {
  const normalized = String(value || "")
    .replace(/[०-९]/g, (digit) => String("०१२३४५६७८९".indexOf(digit)))
    .replace(/[౦-౯]/g, (digit) => String("౦౧౨౩౪౫౬౭౮౯".indexOf(digit)));
  const matches = normalized.match(/\d{9}/g);
  return matches ? matches[0] : "";
}

function formatRupees(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

export default function App() {
  const [language, setLanguage] = useState("en");
  const [consumerNumber, setConsumerNumber] = useState("");
  const [typedText, setTypedText] = useState("");
  const [heardText, setHeardText] = useState("");
  const [bill, setBill] = useState(null);
  const [transaction, setTransaction] = useState(null);
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [numberConfirmed, setNumberConfirmed] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentConsent, setPaymentConsent] = useState(false);
  const [apiStatus, setApiStatus] = useState("checking");
  const recognitionRef = useRef(null);

  const t = translations[language];
  const step = transaction ? 4 : bill ? 3 : consumerNumber ? 2 : 1;
  const speechSupported = typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((response) => {
        if (!response.ok) throw new Error("API unavailable");
        return response.json();
      })
      .then(() => setApiStatus("online"))
      .catch(() => setApiStatus("offline"));
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) recognitionRef.current.abort();
    };
  }, []);

  const sampleNumbers = useMemo(() => ["123456789", "987654321", "246801357"], []);

  function speak(message) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = getSpeechLocale(language);
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  }

  function announceWelcome() {
    speak(t.welcome);
  }

  function parseVoiceCommand(text) {
    setHeardText(text);
    setError("");
    const number = digitsFromText(text);
    if (number) {
      setConsumerNumber(number);
      setNumberConfirmed(false);
      speak(`${t.heard} ${number}. ${t.confirmNumber}`);
      return;
    }

    const lower = text.toLowerCase();
    if (["yes", "అవును", "हाँ", "हां"].some((word) => lower.includes(word))) {
      if (consumerNumber && !numberConfirmed) {
        setNumberConfirmed(true);
        speak(t.yes);
        fetchBill(consumerNumber);
      } else if (bill) {
        setShowPayment(true);
        speak(t.pay);
      }
      return;
    }

    if (["no", "కాదు", "नहीं"].some((word) => lower.includes(word))) {
      setConsumerNumber("");
      setNumberConfirmed(false);
      setBill(null);
      speak(t.no);
      return;
    }

    setError(t.noise);
    speak(t.noise);
  }

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError(t.unsupported);
      return;
    }

    if (recognitionRef.current) recognitionRef.current.abort();
    const recognition = new SpeechRecognition();
    recognition.lang = getSpeechLocale(language);
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
    recognition.continuous = false;

    recognition.onstart = () => {
      setListening(true);
      setError("");
    };
    recognition.onresult = (event) => {
      const result = event.results[event.results.length - 1][0].transcript;
      parseVoiceCommand(result);
    };
    recognition.onerror = (event) => {
      setListening(false);
      if (event.error === "not-allowed") {
        setError("Microphone permission is blocked. Allow microphone access or type your number.");
      } else if (event.error !== "aborted") {
        setError(t.noise);
      }
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
  }

  function stopListening() {
    if (recognitionRef.current) recognitionRef.current.stop();
    setListening(false);
  }

  async function fetchBill(number = consumerNumber) {
    const cleaned = String(number).replace(/\D/g, "");
    if (cleaned.length !== 9) {
      setError("Please enter exactly 9 digits.");
      return;
    }

    setBusy(true);
    setError("");
    setBill(null);
    setTransaction(null);
    try {
      const response = await fetch(`${API_BASE}/bills/${cleaned}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || t.notFound);
      setBill(data.bill);
      setConsumerNumber(cleaned);
      setNumberConfirmed(true);
      speak(`${t.billTitle}. ${t.amount}: ${data.bill.amount} rupees. ${t.due}: ${data.bill.dueDate}.`);
    } catch (requestError) {
      setError(requestError.message || t.error);
      speak(t.notFound);
    } finally {
      setBusy(false);
    }
  }

  async function makePayment() {
    if (!bill || !paymentConsent) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE}/payments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          consumerNumber: bill.consumerNumber,
          confirmed: true
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || t.error);
      setTransaction(data.transaction);
      setShowPayment(false);
      setPaymentConsent(false);
      speak(t.success);
    } catch (requestError) {
      setError(requestError.message || t.error);
    } finally {
      setBusy(false);
    }
  }

  function handleTextSubmit(event) {
    event.preventDefault();
    const value = typedText.trim();
    if (!value) return;
    parseVoiceCommand(value);
    setTypedText("");
  }

  function resetApp() {
    setConsumerNumber("");
    setTypedText("");
    setHeardText("");
    setBill(null);
    setTransaction(null);
    setError("");
    setNumberConfirmed(false);
    setShowPayment(false);
    setPaymentConsent(false);
  }

  function chooseSample(number) {
    setConsumerNumber(number);
    setNumberConfirmed(true);
    fetchBill(number);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Voice Seva home">
          <span className="brand-mark">వ</span>
          <span>
            <strong>Voice Seva</strong>
            <small>వాయిస్ సేవ • Voice assistance</small>
          </span>
        </a>
        <div className={`api-pill ${apiStatus}`}>
          <span className="status-dot" />
          {apiStatus === "online" ? "Demo service online" : apiStatus === "offline" ? "Service offline" : "Connecting…"}
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">SIMPLE • ACCESSIBLE • MULTILINGUAL</span>
          <h1>Electricity services,<br /><em>simply spoken.</em></h1>
          <p>{t.tagline} Check a sample bill using your voice or by typing.</p>
          <div className="trust-note"><span>✓</span> No account or API key required for this demo</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun-orb" />
          <div className="voice-card">
            <span className="voice-wave">〰</span>
            <span>Speak naturally</span>
            <small>తెలుగు · हिंदी · English</small>
          </div>
          <div className="art-leaf leaf-one" />
          <div className="art-leaf leaf-two" />
        </div>
      </section>

      <section className="workspace">
        <aside className="side-panel">
          <div className="side-heading">
            <span className="small-icon">◉</span>
            <div><strong>Your journey</strong><small>Four simple steps</small></div>
          </div>
          <ol className="steps">
            {t.steps.map((label, index) => (
              <li className={step >= index + 1 ? "active" : ""} key={label}>
                <span className="step-number">{step > index + 1 ? "✓" : index + 1}</span>
                <span>{label}</span>
              </li>
            ))}
          </ol>
          <div className="help-card">
            <span className="help-icon">☏</span>
            <strong>{t.help}</strong>
            <p>“{t.sample}”</p>
            <small>{t.voiceHint}</small>
          </div>
        </aside>

        <section className="main-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">YOUR PERSONAL BILL ASSISTANT</span>
              <h2>{t.ready}</h2>
              <p>{t.welcome}</p>
            </div>
            <div className="language-control">
              <label htmlFor="language-select">{t.language}</label>
              <select id="language-select" value={language} onChange={(event) => setLanguage(event.target.value)}>
                <option value="en">English</option>
                <option value="te">తెలుగు</option>
                <option value="hi">हिन्दी</option>
              </select>
            </div>
          </div>

          <div className="voice-stage">
            <button
              className={`mic-button ${listening ? "listening" : ""}`}
              onClick={listening ? stopListening : startListening}
              aria-label={listening ? t.stop : t.mic}
              type="button"
            >
              <span className="mic-symbol">🎙</span>
              {listening && <span className="pulse pulse-one" />}
              {listening && <span className="pulse pulse-two" />}
            </button>
            <strong>{listening ? t.listening : t.mic}</strong>
            <span>{speechSupported ? t.voiceHint : t.unsupported}</span>
            {heardText && <div className="heard-line"><b>{t.heard}:</b> {heardText}</div>}
          </div>

          <form className="consumer-form" onSubmit={handleTextSubmit}>
            <label htmlFor="voice-text">{t.textFallback}</label>
            <div className="input-row">
              <input
                id="voice-text"
                value={typedText}
                onChange={(event) => setTypedText(event.target.value)}
                placeholder={t.placeholder}
                autoComplete="off"
              />
              <button className="send-button" type="submit">{t.send}</button>
            </div>
          </form>

          <div className="number-entry">
            <label htmlFor="consumer-number">{t.consumer}</label>
            <div className="input-row">
              <input
                id="consumer-number"
                value={consumerNumber}
                onChange={(event) => {
                  setConsumerNumber(event.target.value.replace(/\D/g, "").slice(0, 9));
                  setNumberConfirmed(false);
                }}
                placeholder={t.placeholder}
                inputMode="numeric"
                maxLength={9}
              />
              <button className="primary-button" onClick={() => fetchBill()} disabled={busy || consumerNumber.length !== 9}>
                {busy ? "Please wait…" : t.fetch}
              </button>
            </div>
            {consumerNumber.length > 0 && consumerNumber.length !== 9 && (
              <small className="field-hint">Enter 9 digits ({consumerNumber.length}/9)</small>
            )}
          </div>

          {error && <div className="error-box" role="alert"><span>!</span>{error}</div>}

          <div className="sample-area">
            <span>{t.samples}</span>
            <div className="sample-buttons">
              {sampleNumbers.map((number) => (
                <button key={number} type="button" onClick={() => chooseSample(number)}>{number}</button>
              ))}
            </div>
          </div>

          {bill && (
            <section className="bill-card" aria-live="polite">
              <div className="bill-card-top">
                <div><span className="eyebrow">BILL FOUND</span><h3>{t.billTitle}</h3></div>
                <span className="unpaid-badge">● Unpaid</span>
              </div>
              <div className="bill-amount">
                <small>{t.amount}</small>
                <strong>{formatRupees(bill.amount)}</strong>
              </div>
              <div className="bill-grid">
                <div><small>{t.consumer}</small><strong>{bill.consumerNumber}</strong></div>
                <div><small>{t.provider}</small><strong>{bill.provider}</strong></div>
                <div><small>{t.month}</small><strong>{bill.billingMonth}</strong></div>
                <div><small>{t.due}</small><strong>{bill.dueDate}</strong></div>
              </div>
              <button className="primary-button full-button" onClick={() => setShowPayment(true)}>{t.pay}</button>
            </section>
          )}

          {showPayment && bill && (
            <div className="modal-backdrop" role="presentation">
              <section className="payment-modal" role="dialog" aria-modal="true" aria-labelledby="payment-title">
                <button className="modal-close" onClick={() => setShowPayment(false)} aria-label="Close">×</button>
                <span className="modal-icon">₹</span>
                <h3 id="payment-title">{t.payConfirm}</h3>
                <p>You are about to simulate a payment of <strong>{formatRupees(bill.amount)}</strong>.</p>
                <label className="consent-row">
                  <input type="checkbox" checked={paymentConsent} onChange={(event) => setPaymentConsent(event.target.checked)} />
                  <span>{t.confirm}</span>
                </label>
                <div className="modal-actions">
                  <button className="secondary-button" onClick={() => setShowPayment(false)}>{t.cancel}</button>
                  <button className="primary-button" onClick={makePayment} disabled={!paymentConsent || busy}>
                    {busy ? "Processing…" : t.payConfirm}
                  </button>
                </div>
                <small className="demo-warning">{t.demo}</small>
              </section>
            </div>
          )}

          {transaction && (
            <section className="receipt-card" aria-live="polite">
              <div className="success-mark">✓</div>
              <span className="eyebrow">VOICE SEVA RECEIPT</span>
              <h3>{t.success}</h3>
              <p>{t.demo}</p>
              <div className="receipt-line"><span>{t.amount}</span><strong>{formatRupees(transaction.amount)}</strong></div>
              <div className="receipt-line"><span>{t.consumer}</span><strong>{transaction.consumerNumber}</strong></div>
              <div className="receipt-line"><span>{t.transaction}</span><strong>{transaction.reference}</strong></div>
              <div className="receipt-line"><span>{t.status}</span><strong className="success-text">{transaction.status}</strong></div>
              <button className="secondary-button full-button" onClick={resetApp}>{t.reset}</button>
            </section>
          )}

          <p className="privacy-note"><span>ⓘ</span>{t.privacy}</p>
        </section>
      </section>

      <footer className="footer">
        <span>© 2026 Voice Seva Prototype</span>
        <span>Built for inclusive digital access in India</span>
      </footer>
    </main>
  );
}
