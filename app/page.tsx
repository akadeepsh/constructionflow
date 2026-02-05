'use client';
import { useState, useEffect } from 'react';
import { 
  Package, Truck, Plus, X, 
  CheckCircle, FileText, DollarSign, ChevronRight, MessageCircle 
} from 'lucide-react';

// --- Types ---
type RequestStatus = 'Open' | 'Quote Received' | 'PO Issued' | 'Rejected';

interface RFQ {
  id: string;
  item: string;
  qty: string;
  location: string;
  status: RequestStatus;
  price?: string;           // Provider's price
  providerNote?: string;    // Provider's comments
  timestamp: string;
}

// --- Components ---

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-3 rounded-lg shadow-xl flex items-center gap-3 animate-slide-up z-50">
      <div className="bg-green-500 rounded-full p-1">
        <CheckCircle className="w-4 h-4 text-white" />
      </div>
      <p className="font-medium text-sm">{message}</p>
    </div>
  );
}

function Modal({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
        <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50">
          <h3 className="font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function ConstructionDashboard() {
  const [view, setView] = useState<'buyer' | 'provider'>('buyer');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Modal States
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [activeQuoteId, setActiveQuoteId] = useState<string | null>(null); // Track which ID is being quoted

  // Data State
  const [requests, setRequests] = useState<RFQ[]>([
    {
      id: 'RFQ-9851',
      item: "Steel Rods + Binding Wire",
      qty: "200 + 50kg",
      location: "HSR Layout",
      status: 'Open',
      timestamp: '10:42 AM'
    },
    {
      id: 'RFQ-5855',
      item: "Cement Bags",
      qty: "50",
      location: "Site B",
      status: 'Quote Received',
      price: '450.00',
      providerNote: 'Price includes unloading charges.',
      timestamp: '09:15 AM'
    }
  ]);

  // Forms State
  const [requestForm, setRequestForm] = useState({ item: '', qty: '', location: '' });
  const [quoteForm, setQuoteForm] = useState({ price: '', note: '' });

  // --- HANDLERS ---

  // 1. Buyer Creates Request
  const handleNewRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: RFQ = {
      id: `RFQ-${Math.floor(Math.random() * 9000) + 1000}`,
      item: requestForm.item,
      qty: requestForm.qty,
      location: requestForm.location,
      status: 'Open',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setRequests([newReq, ...requests]);
    setIsRequestModalOpen(false);
    setRequestForm({ item: '', qty: '', location: '' });
    setToastMsg("Request created successfully!");
  };

  // 2. Provider Submits Quote
  const openQuoteModal = (id: string) => {
    setActiveQuoteId(id);
    setQuoteForm({ price: '', note: '' }); // Reset form
  };

  const submitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeQuoteId) return;

    setRequests(prev => prev.map(r => {
      if (r.id === activeQuoteId) {
        return { 
          ...r, 
          status: 'Quote Received', 
          price: quoteForm.price, 
          providerNote: quoteForm.note 
        };
      }
      return r;
    }));

    setActiveQuoteId(null); // Close modal
    setToastMsg("Quote sent successfully!");
  };

  // 3. General Actions
  const handleReject = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
    setToastMsg("Request Rejected");
  };

  const handleApprovePO = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'PO Issued' } : r));
    setToastMsg("Purchase Order Issued!");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {toastMsg && <Toast message={toastMsg} onClose={() => setToastMsg(null)} />}

      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Package className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">ConstructFlow <span className="text-xs font-normal text-slate-500 border border-slate-200 px-1 rounded bg-slate-100">MVP</span></span>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setView('buyer')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${view === 'buyer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Buyer Portal
          </button>
          <button 
            onClick={() => setView('provider')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${view === 'provider' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Provider Portal
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{view === 'buyer' ? 'Your Requests' : 'Incoming RFQs'}</h1>
            <p className="text-slate-500 mt-1">
              {view === 'buyer' 
                ? 'Manage requests and approve quotes.' 
                : 'Review requests, check availability, and submit quotes.'}
            </p>
          </div>
          
          {view === 'buyer' && (
            <button 
              onClick={() => setIsRequestModalOpen(true)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg shadow-sm transition-all active:scale-95 font-medium"
            >
              <Plus className="w-4 h-4" />
              New Request
            </button>
          )}
        </div>

        {/* Requests Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="p-4">RFQ ID</th>
                <th className="p-4">Request Details</th>
                <th className="p-4">Delivery To</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="p-4 font-mono text-sm text-slate-500">{req.id}</td>
                  <td className="p-4">
                    <div className="font-medium text-slate-900">{req.item}</div>
                    <div className="text-sm text-slate-500 mt-0.5">Qty: {req.qty}</div>
                    
                    {/* QUOTE DISPLAY */}
                    {req.price && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-100">
                          <DollarSign className="w-3 h-3" /> ${req.price}
                        </span>
                        {req.providerNote && (
                          <span className="inline-flex items-center gap-1 text-xs text-blue-700 bg-blue-50 px-2 py-1 rounded border border-blue-100" title={req.providerNote}>
                            <MessageCircle className="w-3 h-3" /> 
                            {req.providerNote.length > 20 ? req.providerNote.substring(0,20) + '...' : req.providerNote}
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Truck className="w-4 h-4 text-slate-400" />
                      {req.location}
                    </div>
                  </td>
                  <td className="p-4">
                     <StatusBadge status={req.status} />
                  </td>
                  <td className="p-4 text-right">
                    {/* ACTION LOGIC */}
                    {view === 'buyer' ? (
                      req.status === 'Quote Received' ? (
                        <button 
                          onClick={() => handleApprovePO(req.id)}
                          className="inline-flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded-md transition-colors shadow-sm"
                        >
                          Approve PO <ChevronRight className="w-3 h-3" />
                        </button>
                      ) : req.status === 'PO Issued' ? (
                        <span className="text-xs font-medium text-slate-400">Completed</span>
                      ) : (
                        <span className="text-xs font-medium text-slate-400">Waiting...</span>
                      )
                    ) : (
                      // Provider View
                      req.status === 'Open' ? (
                        <div className="flex justify-end gap-2">
                          <button 
                             onClick={() => handleReject(req.id)}
                             className="text-xs font-medium text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-md border border-transparent hover:border-red-100 transition-colors"
                          >
                            Reject
                          </button>
                          <button 
                             onClick={() => openQuoteModal(req.id)}
                             className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-1.5 rounded-md transition-colors shadow-sm"
                          >
                            Send Quote
                          </button>
                        </div>
                      ) : req.status === 'Quote Received' ? (
                        <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded">Quote Sent</span>
                      ) : req.status === 'PO Issued' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                          <CheckCircle className="w-3 h-3" /> Order Confirmed
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Rejected</span>
                      )
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* 1. NEW REQUEST MODAL (Buyer) */}
      <Modal isOpen={isRequestModalOpen} onClose={() => setIsRequestModalOpen(false)} title="Create New Request">
        <form onSubmit={handleNewRequest} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Item Required</label>
            <input required type="text" placeholder="e.g. 50 bags of cement" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              value={requestForm.item} onChange={e => setRequestForm({...requestForm, item: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
              <input required type="text" placeholder="e.g. 50" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                value={requestForm.qty} onChange={e => setRequestForm({...requestForm, qty: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
              <input required type="text" placeholder="Site Name" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                value={requestForm.location} onChange={e => setRequestForm({...requestForm, location: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg mt-2">Submit Request</button>
        </form>
      </Modal>

      {/* 2. SEND QUOTE MODAL (Provider) */}
      <Modal isOpen={!!activeQuoteId} onClose={() => setActiveQuoteId(null)} title="Submit Quote">
        <form onSubmit={submitQuote} className="space-y-4">
           {/* Context of what they are quoting */}
           <div className="bg-slate-50 p-3 rounded-lg text-sm text-slate-600 mb-2 border border-slate-100">
              Quoting for: <span className="font-semibold text-slate-900">{requests.find(r => r.id === activeQuoteId)?.item}</span>
           </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Total Price ($)</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-slate-400">$</span>
              <input required type="number" placeholder="0.00" className="w-full border border-slate-300 rounded-lg pl-7 pr-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                value={quoteForm.price} onChange={e => setQuoteForm({...quoteForm, price: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Comments / Notes</label>
            <textarea placeholder="e.g. Only 'UltraTech' brand available. Delivery by Tuesday." rows={3} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              value={quoteForm.note} onChange={e => setQuoteForm({...quoteForm, note: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 rounded-lg mt-2">Send Quote</button>
        </form>
      </Modal>

      {/* Styles */}
      <style jsx global>{`
        @keyframes slide-up { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
        @keyframes scale-in { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-scale-in { animation: scale-in 0.2s ease-out; }
      `}</style>
    </div>
  );
}

function StatusBadge({ status }: { status: RequestStatus }) {
  const styles = {
    'Open': 'bg-blue-50 text-blue-700 border-blue-200',
    'Quote Received': 'bg-amber-50 text-amber-700 border-amber-200',
    'PO Issued': 'bg-green-50 text-green-700 border-green-200',
    'Rejected': 'bg-red-50 text-red-700 border-red-200',
  };
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[status]}`}>{status}</span>;
}