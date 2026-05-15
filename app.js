// Destructuring de React global para que useState, useEffect, etc. funcionen
const { useState, useEffect, useRef, useMemo } = React;
// Los iconos vienen del wrapper lucideReact (definido en icon-wrapper.js)
const {
  Camera, Plus, Search, Package, FlaskConical, TestTubes, Wrench, Boxes,
  AlertTriangle, Calendar, TrendingDown, TrendingUp, Edit3, Trash2, X,
  ChevronRight, Home, BarChart3, Download, ArrowDown, ArrowUp, Clock,
  ScanLine, ImageIcon, Check, Loader2,
  Share2, RotateCcw, User, MapPin, ArrowRightLeft, History,
  Shield, FileText, Upload, ExternalLink, Eye
} = lucideReact;

// ============== PALETA ==============
const C = {
  bg: '#0E1414',
  surface: '#1A2122',
  surfaceLight: '#252D2E',
  border: '#2F3839',
  text: '#E8E6E1',
  textDim: '#8A908F',
  accent: '#6FCF97',       // verde laboratorio
  accentDark: '#3D9E68',
  warn: '#E6A23C',
  danger: '#E55B5B',
  info: '#4A9EFF',
};

// ============== CATEGORÍAS ==============
const CATEGORIES = {
  reactivo: { label: 'Reactivo', icon: FlaskConical, color: '#6FCF97' },
  medio:    { label: 'Medio de cultivo', icon: TestTubes, color: '#9B7FE6' },
  equipo:   { label: 'Equipo', icon: Wrench, color: '#4A9EFF' },
  insumo:   { label: 'Insumo', icon: Boxes, color: '#E6A23C' },
};

const UNITS = ['g', 'mg', 'kg', 'mL', 'L', 'µL', 'unidades', 'cajas', 'frascos', 'placas'];

// ============== PICTOGRAMAS GHS ==============
// Los 9 pictogramas oficiales del Sistema Globalmente Armonizado
// Cada uno se representa con un rombo rojo y un símbolo SVG inscrito
const GHS_PICTOGRAMS = {
  explosive: {
    code: 'GHS01',
    label: 'Explosivo',
    short: 'Explosivo',
    description: 'Sustancia explosiva, autorreactiva o peróxido orgánico',
    symbol: '💥',
  },
  flammable: {
    code: 'GHS02',
    label: 'Inflamable',
    short: 'Inflamable',
    description: 'Líquidos, sólidos, gases o aerosoles inflamables',
    symbol: '🔥',
  },
  oxidizing: {
    code: 'GHS03',
    label: 'Comburente',
    short: 'Comburente',
    description: 'Gases, líquidos o sólidos comburentes (oxidantes)',
    symbol: '⊙',
  },
  gas_pressure: {
    code: 'GHS04',
    label: 'Gas a presión',
    short: 'Gas presión',
    description: 'Gases comprimidos, licuados o disueltos',
    symbol: '◎',
  },
  corrosive: {
    code: 'GHS05',
    label: 'Corrosivo',
    short: 'Corrosivo',
    description: 'Corrosivo para metales, piel o lesiones oculares graves',
    symbol: '⚗',
  },
  toxic: {
    code: 'GHS06',
    label: 'Tóxico',
    short: 'Tóxico',
    description: 'Toxicidad aguda (categorías 1, 2 o 3)',
    symbol: '☠',
  },
  harmful: {
    code: 'GHS07',
    label: 'Nocivo / Irritante',
    short: 'Nocivo',
    description: 'Toxicidad aguda categoría 4, irritante, sensibilizante',
    symbol: '!',
  },
  health_hazard: {
    code: 'GHS08',
    label: 'Peligro para la salud',
    short: 'Salud',
    description: 'Carcinógeno, mutágeno, tóxico para la reproducción',
    symbol: '⚕',
  },
  environmental: {
    code: 'GHS09',
    label: 'Peligro ambiental',
    short: 'Ambiental',
    description: 'Tóxico para el medio ambiente acuático',
    symbol: '🌊',
  },
};

// Renderizar el rombo rojo del pictograma GHS como SVG
function GHSIcon({ pictogram, size = 24 }) {
  const data = GHS_PICTOGRAMS[pictogram];
  if (!data) return null;
  // Símbolos SVG inscritos en el rombo rojo (estándar GHS)
  const symbols = {
    explosive: 'M 24 8 L 28 18 L 38 16 L 30 24 L 36 34 L 24 28 L 12 34 L 18 24 L 10 16 L 20 18 Z',
    flammable: 'M 24 10 Q 18 16 22 22 Q 26 26 22 32 Q 28 30 28 24 Q 32 26 30 32 Q 36 28 32 18 Q 28 22 28 16 Q 24 14 24 10 Z',
    oxidizing: 'M 14 30 Q 24 8 34 30 M 24 18 L 24 26 M 24 30 L 24 30',
    gas_pressure: 'M 24 12 L 24 28 M 18 14 L 18 28 M 30 14 L 30 28 M 16 28 L 32 28 L 32 34 L 16 34 Z',
    corrosive: 'M 8 14 L 16 14 L 16 22 Z M 32 14 L 40 14 L 32 22 Z M 14 28 L 18 32 L 14 36 M 30 28 L 34 32 L 30 36 M 10 34 L 38 34',
    toxic: 'M 24 12 C 18 12 14 16 14 22 C 14 26 16 28 18 30 L 18 34 L 30 34 L 30 30 C 32 28 34 26 34 22 C 34 16 30 12 24 12 Z M 20 20 L 22 22 M 26 20 L 28 22 M 20 28 Q 24 26 28 28',
    harmful: 'M 24 12 L 24 26 M 24 30 L 24 32',
    health_hazard: 'M 18 14 L 30 14 L 30 22 L 38 22 L 38 30 L 30 30 L 30 38 L 18 38 L 18 30 L 10 30 L 10 22 L 18 22 Z',
    environmental: 'M 8 26 Q 16 22 24 26 T 40 26 M 8 32 Q 16 28 24 32 T 40 32 M 18 14 L 22 18 L 18 22 M 28 16 Q 32 18 30 22',
  };
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    style: { display: 'inline-block', verticalAlign: 'middle' },
  }, [
    // Rombo rojo con borde
    React.createElement('polygon', {
      key: 'diamond',
      points: '24,2 46,24 24,46 2,24',
      fill: '#FFFFFF',
      stroke: '#D40C1A',
      strokeWidth: 3,
      strokeLinejoin: 'round',
    }),
    // Símbolo interior
    React.createElement('path', {
      key: 'symbol',
      d: symbols[pictogram] || 'M 24 16 L 24 28 M 24 32 L 24 32',
      fill: 'none',
      stroke: '#1A1A1A',
      strokeWidth: 2.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    }),
  ]);
}

// ============== INDEXED DB PARA PDFs ==============
// Los PDFs son demasiado pesados para localStorage. Usamos IndexedDB.
const PDF_DB_NAME = 'labstock_pdfs';
const PDF_STORE = 'sds';

function openPdfDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(PDF_DB_NAME, 1);
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(PDF_STORE)) {
        db.createObjectStore(PDF_STORE, { keyPath: 'itemId' });
      }
    };
  });
}

async function savePdf(itemId, blob, filename) {
  try {
    const db = await openPdfDB();
    const tx = db.transaction(PDF_STORE, 'readwrite');
    tx.objectStore(PDF_STORE).put({ itemId, blob, filename, savedAt: Date.now() });
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch (e) {
    console.error('Error guardando PDF:', e);
    return false;
  }
}

async function getPdf(itemId) {
  try {
    const db = await openPdfDB();
    const tx = db.transaction(PDF_STORE, 'readonly');
    const req = tx.objectStore(PDF_STORE).get(itemId);
    return new Promise((resolve) => {
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (e) {
    return null;
  }
}

async function deletePdf(itemId) {
  try {
    const db = await openPdfDB();
    const tx = db.transaction(PDF_STORE, 'readwrite');
    tx.objectStore(PDF_STORE).delete(itemId);
    return new Promise((resolve) => {
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch (e) {
    return false;
  }
}

async function hasPdf(itemId) {
  const pdf = await getPdf(itemId);
  return pdf !== null;
}

// ============== APP PRINCIPAL ==============
function App() {
  const [view, setView] = useState('home');
  const [items, setItems] = useState([]);
  const [history, setHistory] = useState([]);
  const [loans, setLoans] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [toast, setToast] = useState(null);
  const [loanFormFor, setLoanFormFor] = useState(null); // ítem para préstamo
  const [returnLoan, setReturnLoan] = useState(null);   // préstamo a retornar

  // ===== Persistencia =====
  useEffect(() => {
    try {
      const r = localStorage.getItem('labstock_items');
      if (r) setItems(JSON.parse(r));
    } catch {}
    try {
      const h = localStorage.getItem('labstock_history');
      if (h) setHistory(JSON.parse(h));
    } catch {}
    try {
      const l = localStorage.getItem('labstock_loans');
      if (l) setLoans(JSON.parse(l));
    } catch {}
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try { localStorage.setItem('labstock_items', JSON.stringify(items)); } catch {}
  }, [items, isLoaded]);
  useEffect(() => {
    if (!isLoaded) return;
    try { localStorage.setItem('labstock_history', JSON.stringify(history)); } catch {}
  }, [history, isLoaded]);
  useEffect(() => {
    if (!isLoaded) return;
    try { localStorage.setItem('labstock_loans', JSON.stringify(loans)); } catch {}
  }, [loans, isLoaded]);

  const showToast = (text, type = 'ok') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ===== Lógica de scan =====
  const handleScanResult = (barcode, photo) => {
    const existing = items.find(it => it.barcode && it.barcode === barcode);
    if (existing) {
      setScanResult({ item: existing, photo, isExisting: true });
    } else {
      // Ítem nuevo: ir directo al formulario
      setEditingItem({ barcode, photo });
      setView('edit');
    }
  };

  // ===== Movimientos =====
  const addStock = (itemId, amount, note) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    const newQty = (parseFloat(item.quantity) || 0) + parseFloat(amount);
    setItems(items.map(i => i.id === itemId ? { ...i, quantity: newQty } : i));
    setHistory([{
      id: `h${Date.now()}`,
      itemId, itemName: item.name,
      type: 'in', amount: parseFloat(amount), unit: item.unit,
      note: note || '', timestamp: Date.now(),
    }, ...history]);
    showToast(`+${amount} ${item.unit} agregados a ${item.name}`, 'ok');
  };

  // ===== Helpers de stock con préstamos =====
  // Cantidad actualmente prestada de un ítem (sumatoria de préstamos activos)
  const getLoanedQty = (itemId) => {
    return loans
      .filter(l => l.itemId === itemId && l.status === 'active')
      .reduce((sum, l) => sum + (parseFloat(l.amount) || 0), 0);
  };

  // Cantidad disponible para usar/prestar = quantity total - prestado
  const getAvailableQty = (item) => {
    if (!item) return 0;
    const total = parseFloat(item.quantity) || 0;
    return total - getLoanedQty(item.id);
  };

  const useStock = (itemId, amount, note) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    const available = getAvailableQty(item);
    if (parseFloat(amount) > available) {
      showToast(`Stock insuficiente. Disponible: ${available} ${item.unit} (${getLoanedQty(itemId)} prestado)`, 'danger');
      return false;
    }
    const newQty = (parseFloat(item.quantity) || 0) - parseFloat(amount);
    setItems(items.map(i => i.id === itemId ? { ...i, quantity: newQty } : i));
    setHistory([{
      id: `h${Date.now()}`,
      itemId, itemName: item.name,
      type: 'out', amount: parseFloat(amount), unit: item.unit,
      note: note || '', timestamp: Date.now(),
    }, ...history]);
    showToast(`-${amount} ${item.unit} usados de ${item.name}`, 'ok');
    return true;
  };

  // ===== Préstamos =====
  const createLoan = (itemId, amount, destination, requester, expectedReturn, notes) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return false;
    const available = getAvailableQty(item);
    const amt = parseFloat(amount);
    if (amt <= 0 || amt > available) {
      showToast(`Cantidad inválida. Disponible: ${available} ${item.unit}`, 'danger');
      return false;
    }
    const loan = {
      id: `l${Date.now()}`,
      itemId,
      itemName: item.name,
      itemCategory: item.category,
      unit: item.unit,
      amount: amt,
      destination: (destination || '').trim(),
      requester: (requester || '').trim(),
      loanDate: Date.now(),
      expectedReturn: expectedReturn || null,
      returnDate: null,
      status: 'active',
      notes: (notes || '').trim(),
    };
    setLoans([loan, ...loans]);
    setHistory([{
      id: `h${Date.now()}`,
      itemId, itemName: item.name,
      type: 'loan_out', amount: amt, unit: item.unit,
      note: `Préstamo a ${destination}${requester ? ` (${requester})` : ''}`,
      timestamp: Date.now(),
      loanId: loan.id,
    }, ...history]);
    showToast(`Préstamo registrado: ${amt} ${item.unit} a ${destination}`, 'ok');
    return true;
  };

  const closeLoan = (loanId) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return false;
    setLoans(loans.map(l => l.id === loanId ? { ...l, status: 'returned', returnDate: Date.now() } : l));
    setHistory([{
      id: `h${Date.now()}`,
      itemId: loan.itemId, itemName: loan.itemName,
      type: 'loan_in', amount: loan.amount, unit: loan.unit,
      note: `Retorno desde ${loan.destination}`,
      timestamp: Date.now(),
      loanId: loan.id,
    }, ...history]);
    showToast(`Préstamo cerrado: ${loan.amount} ${loan.unit} retornados desde ${loan.destination}`, 'ok');
    return true;
  };

  const cancelLoan = (loanId) => {
    if (!confirm('¿Eliminar este préstamo del registro? Esta acción no se puede deshacer.')) return;
    setLoans(loans.filter(l => l.id !== loanId));
    showToast('Préstamo eliminado del registro', 'ok');
  };

  // Destinos frecuentes (sugerencias) y solicitantes frecuentes
  const getFrequentDestinations = () => {
    const counts = {};
    loans.forEach(l => {
      if (l.destination) counts[l.destination] = (counts[l.destination] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([d]) => d);
  };
  const getFrequentRequesters = () => {
    const counts = {};
    loans.forEach(l => {
      if (l.requester) counts[l.requester] = (counts[l.requester] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([r]) => r);
  };

  const saveItem = (data) => {
    const existingItem = items.find(i => i.id === data.id);
    if (existingItem) {
      // editando ítem existente
      setItems(items.map(i => i.id === data.id ? { ...i, ...data } : i));
      showToast('Ítem actualizado', 'ok');
    } else {
      // nuevo (el id puede venir de EditItemView para asociar PDF, o generarse aquí)
      const newItem = {
        ...data,
        id: data.id || `i${Date.now()}`,
        createdAt: Date.now(),
      };
      setItems([...items, newItem]);
      setHistory([{
        id: `h${Date.now()}`,
        itemId: newItem.id, itemName: newItem.name,
        type: 'create', amount: parseFloat(newItem.quantity) || 0, unit: newItem.unit,
        note: 'Alta inicial en inventario', timestamp: Date.now(),
      }, ...history]);
      showToast(`${newItem.name} agregado al inventario`, 'ok');
    }
    setEditingItem(null);
    setView('inventory');
  };

  const deleteItem = (itemId) => {
    if (!confirm('¿Eliminar este ítem del inventario? El historial se conservará. La SDS asociada también se eliminará.')) return;
    setItems(items.filter(i => i.id !== itemId));
    // Eliminar PDF de SDS asociado si existe (no esperamos la promesa)
    deletePdf(itemId).catch(() => {});
    setSelectedItem(null);
    setView('inventory');
    showToast('Ítem eliminado', 'ok');
  };

  // ===== KPIs derivados =====
  const stats = useMemo(() => {
    // Calcular cantidad prestada por ítem (mapa)
    const loanedByItem = {};
    loans.forEach(l => {
      if (l.status === 'active') {
        loanedByItem[l.itemId] = (loanedByItem[l.itemId] || 0) + (parseFloat(l.amount) || 0);
      }
    });

    // Stock bajo: usar disponible (no total)
    const lowStock = items.filter(i => {
      const q = (parseFloat(i.quantity) || 0) - (loanedByItem[i.id] || 0);
      const min = parseFloat(i.minStock) || 0;
      return min > 0 && q <= min;
    });

    const today = new Date();
    today.setHours(0,0,0,0);
    const in30days = new Date(today);
    in30days.setDate(in30days.getDate() + 30);
    const in7days = new Date(today);
    in7days.setDate(in7days.getDate() + 7);

    const expiring = items.filter(i => {
      if (!i.expiry) return false;
      const exp = new Date(i.expiry);
      return exp <= in30days;
    });

    const expired = items.filter(i => {
      if (!i.expiry) return false;
      return new Date(i.expiry) < today;
    });

    // Préstamos activos
    const activeLoans = loans.filter(l => l.status === 'active');
    const overdueLoans = activeLoans.filter(l => {
      if (!l.expectedReturn) return false;
      return new Date(l.expectedReturn) < today;
    });
    const dueSoonLoans = activeLoans.filter(l => {
      if (!l.expectedReturn) return false;
      const er = new Date(l.expectedReturn);
      return er >= today && er <= in7days;
    });

    return { lowStock, expiring, expired, activeLoans, overdueLoans, dueSoonLoans };
  }, [items, loans]);

  if (!isLoaded) {
    return (
      <div style={{
        minHeight: '100vh',
        background: C.bg,
        color: C.text,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"Inter", system-ui, sans-serif',
      }}>
        <Loader2 size={32} style={{ animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }`}</style>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: C.bg,
      color: C.text,
      fontFamily: '"Inter", -apple-system, system-ui, sans-serif',
      paddingBottom: '90px', // espacio para nav inferior
      position: 'relative',
    }}>
      {/* Header */}
      <header style={{
        padding: '16px 18px 14px',
        borderBottom: `1px solid ${C.border}`,
        background: C.surface,
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px',
            background: C.accent,
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <FlaskConical size={18} color={C.bg} strokeWidth={2.5} />
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '17px',
              fontWeight: 700,
              letterSpacing: '-0.01em',
            }}>LabStock</h1>
            <p style={{
              margin: 0,
              fontSize: '11px',
              color: C.textDim,
              fontFamily: '"JetBrains Mono", monospace',
              letterSpacing: '0.04em',
            }}>INVENTARIO DE LABORATORIO</p>
          </div>
        </div>
      </header>

      {/* Contenido */}
      <main style={{ padding: '18px' }}>
        {view === 'home' && (
          <HomeView
            items={items}
            stats={stats}
            history={history}
            onGoTo={setView}
            onSelectItem={(it) => { setSelectedItem(it); setView('detail'); }}
          />
        )}
        {view === 'inventory' && (
          <InventoryView
            items={items}
            stats={stats}
            onSelectItem={(it) => { setSelectedItem(it); setView('detail'); }}
            onAdd={() => { setEditingItem({}); setView('edit'); }}
            getLoanedQty={getLoanedQty}
          />
        )}
        {view === 'scan' && (
          <ScanView
            onResult={handleScanResult}
            onCancel={() => setView('home')}
            onManualAdd={() => { setEditingItem({}); setView('edit'); }}
          />
        )}
        {view === 'edit' && (
          <EditItemView
            initial={editingItem}
            onSave={saveItem}
            onCancel={() => { setEditingItem(null); setView('inventory'); }}
          />
        )}
        {view === 'detail' && selectedItem && (
          <ItemDetailView
            item={items.find(i => i.id === selectedItem.id) || selectedItem}
            history={history.filter(h => h.itemId === selectedItem.id)}
            loans={loans.filter(l => l.itemId === selectedItem.id)}
            getAvailableQty={getAvailableQty}
            getLoanedQty={getLoanedQty}
            onBack={() => setView('inventory')}
            onEdit={() => { setEditingItem(selectedItem); setView('edit'); }}
            onDelete={() => deleteItem(selectedItem.id)}
            onAddStock={addStock}
            onUseStock={useStock}
            onLoan={() => setLoanFormFor(selectedItem)}
            onReturnLoan={(loan) => setReturnLoan(loan)}
          />
        )}
        {view === 'loans' && (
          <LoansView
            loans={loans}
            stats={stats}
            onSelectLoan={(loan) => setReturnLoan(loan)}
            onCancelLoan={cancelLoan}
            onSelectItemForLoan={() => setView('inventory')}
          />
        )}
        {view === 'reports' && (
          <ReportsView items={items} history={history} stats={stats} loans={loans} />
        )}
      </main>

      {/* Modal de Scan result */}
      {scanResult && (
        <ScanResultModal
          result={scanResult}
          getAvailableQty={getAvailableQty}
          getLoanedQty={getLoanedQty}
          onClose={() => setScanResult(null)}
          onIncoming={(amount, note) => {
            addStock(scanResult.item.id, amount, note || 'Vía escaneo');
            setScanResult(null);
          }}
          onOutgoing={(amount, note) => {
            const ok = useStock(scanResult.item.id, amount, note || 'Vía escaneo');
            if (ok) setScanResult(null);
          }}
          onLoan={() => {
            setLoanFormFor(scanResult.item);
            setScanResult(null);
          }}
        />
      )}

      {/* Modal de préstamo */}
      {loanFormFor && (
        <LoanFormModal
          item={loanFormFor}
          getAvailableQty={getAvailableQty}
          frequentDestinations={getFrequentDestinations()}
          frequentRequesters={getFrequentRequesters()}
          onClose={() => setLoanFormFor(null)}
          onConfirm={(amount, destination, requester, expectedReturn, notes) => {
            const ok = createLoan(loanFormFor.id, amount, destination, requester, expectedReturn, notes);
            if (ok) setLoanFormFor(null);
          }}
        />
      )}

      {/* Modal de retorno de préstamo */}
      {returnLoan && (
        <ReturnLoanModal
          loan={returnLoan}
          onClose={() => setReturnLoan(null)}
          onConfirm={() => {
            closeLoan(returnLoan.id);
            setReturnLoan(null);
          }}
        />
      )}

      {/* Bottom Nav */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: C.surface,
        borderTop: `1px solid ${C.border}`,
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr) auto',
        zIndex: 50,
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}>
        <NavBtn icon={Home} label="Inicio" active={view === 'home'} onClick={() => setView('home')} />
        <NavBtn icon={Package} label="Inventario" active={view === 'inventory'} onClick={() => setView('inventory')} />
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setView('scan')}
            style={{
              position: 'absolute',
              top: '-22px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              background: C.accent,
              border: `4px solid ${C.bg}`,
              color: C.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(111,207,151,0.35)',
            }}
          >
            <ScanLine size={26} strokeWidth={2.5} />
          </button>
          <div style={{ height: '64px' }} />
        </div>
        <NavBtn
          icon={ArrowRightLeft}
          label="Préstamos"
          active={view === 'loans'}
          onClick={() => setView('loans')}
          badge={stats.activeLoans?.length || 0}
        />
        <NavBtn icon={BarChart3} label="Reportes" active={view === 'reports'} onClick={() => setView('reports')} />
      </nav>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed',
          top: '70px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: toast.type === 'danger' ? C.danger : toast.type === 'warn' ? C.warn : C.accent,
          color: C.bg,
          padding: '10px 18px',
          borderRadius: '24px',
          fontSize: '13px',
          fontWeight: 600,
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          maxWidth: '90%',
          textAlign: 'center',
          zIndex: 100,
        }}>{toast.text}</div>
      )}
    </div>
  );
}

// ============== HOME ==============
function HomeView({ items, stats, history, onGoTo, onSelectItem }) {
  const recentHistory = history.slice(0, 5);

  return (
    <div>
      {/* Saludo */}
      <div style={{ marginBottom: '20px' }}>
        <p style={{
          margin: 0,
          fontSize: '12px',
          color: C.textDim,
          fontFamily: '"JetBrains Mono", monospace',
          letterSpacing: '0.05em',
        }}>{new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}</p>
        <h2 style={{
          margin: '4px 0 0',
          fontSize: '22px',
          fontWeight: 700,
          letterSpacing: '-0.01em',
        }}>Estado del inventario</h2>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '18px' }}>
        <KPIBox label="Ítems totales" value={items.length} color={C.accent} />
        <KPIBox
          label="Préstamos activos"
          value={stats.activeLoans?.length || 0}
          color={stats.overdueLoans?.length > 0 ? C.danger : C.info}
          sub={stats.overdueLoans?.length > 0 ? `${stats.overdueLoans.length} vencido${stats.overdueLoans.length > 1 ? 's' : ''}` : 'al día'}
        />
      </div>

      {/* Alertas */}
      {(stats.expired.length > 0 || stats.lowStock.length > 0 || stats.expiring.length > 0 || stats.overdueLoans?.length > 0 || stats.dueSoonLoans?.length > 0) && (
        <div style={{ marginBottom: '20px' }}>
          <SectionHeader title="Alertas" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {stats.overdueLoans?.length > 0 && (
              <AlertCard
                icon={ArrowRightLeft}
                color={C.danger}
                title={`${stats.overdueLoans.length} préstamo${stats.overdueLoans.length > 1 ? 's' : ''} vencido${stats.overdueLoans.length > 1 ? 's' : ''}`}
                subtitle={stats.overdueLoans.slice(0, 2).map(l => `${l.itemName} → ${l.destination}`).join(', ') + (stats.overdueLoans.length > 2 ? '...' : '')}
                onClick={() => onGoTo('loans')}
              />
            )}
            {stats.expired.length > 0 && (
              <AlertCard
                icon={Calendar}
                color={C.danger}
                title={`${stats.expired.length} ítem${stats.expired.length > 1 ? 's' : ''} vencido${stats.expired.length > 1 ? 's' : ''}`}
                subtitle={stats.expired.slice(0, 2).map(i => i.name).join(', ') + (stats.expired.length > 2 ? '...' : '')}
                onClick={() => onSelectItem(stats.expired[0])}
              />
            )}
            {stats.dueSoonLoans?.length > 0 && (
              <AlertCard
                icon={Clock}
                color={C.warn}
                title={`${stats.dueSoonLoans.length} préstamo${stats.dueSoonLoans.length > 1 ? 's' : ''} por retornar pronto`}
                subtitle={stats.dueSoonLoans.slice(0, 2).map(l => `${l.itemName} → ${l.destination}`).join(', ') + (stats.dueSoonLoans.length > 2 ? '...' : '')}
                onClick={() => onGoTo('loans')}
              />
            )}
            {stats.lowStock.length > 0 && (
              <AlertCard
                icon={TrendingDown}
                color={C.warn}
                title={`${stats.lowStock.length} ítem${stats.lowStock.length > 1 ? 's' : ''} con stock bajo`}
                subtitle={stats.lowStock.slice(0, 2).map(i => `${i.name} (${i.quantity} ${i.unit})`).join(', ') + (stats.lowStock.length > 2 ? '...' : '')}
                onClick={() => onSelectItem(stats.lowStock[0])}
              />
            )}
            {stats.expiring.length > 0 && (
              <AlertCard
                icon={Clock}
                color={C.warn}
                title={`${stats.expiring.length} ítem${stats.expiring.length > 1 ? 's' : ''} próximo${stats.expiring.length > 1 ? 's' : ''} a vencer`}
                subtitle={stats.expiring.slice(0, 2).map(i => `${i.name} (${i.expiry})`).join(', ') + (stats.expiring.length > 2 ? '...' : '')}
                onClick={() => onSelectItem(stats.expiring[0])}
              />
            )}
          </div>
        </div>
      )}

      {/* Acceso rápido por categoría */}
      <SectionHeader title="Por categoría" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
        {Object.entries(CATEGORIES).map(([key, cat]) => {
          const count = items.filter(i => i.category === key).length;
          const Icon = cat.icon;
          return (
            <button
              key={key}
              onClick={() => onGoTo('inventory')}
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: '10px',
                padding: '14px',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <Icon size={20} color={cat.color} />
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: C.text }}>{cat.label}</div>
                <div style={{ fontSize: '11px', color: C.textDim, marginTop: '2px' }}>{count} ítem{count !== 1 ? 's' : ''}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Movimientos recientes */}
      {recentHistory.length > 0 && (
        <>
          <SectionHeader title="Movimientos recientes" />
          <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: '10px', overflow: 'hidden' }}>
            {recentHistory.map((h, i) => (
              <div key={h.id} style={{
                padding: '12px 14px',
                borderBottom: i < recentHistory.length - 1 ? `1px solid ${C.border}` : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <div style={{
                  width: '32px', height: '32px',
                  borderRadius: '8px',
                  background: h.type === 'in' || h.type === 'create' ? 'rgba(111,207,151,0.15)' : 'rgba(229,91,91,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {h.type === 'in' || h.type === 'create' ? (
                    <ArrowUp size={16} color={C.accent} />
                  ) : (
                    <ArrowDown size={16} color={C.danger} />
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {h.itemName}
                  </div>
                  <div style={{ fontSize: '11px', color: C.textDim }}>
                    {h.type === 'in' ? '+' : h.type === 'create' ? '★ ' : '−'}{h.amount} {h.unit}
                    {' · '}
                    {new Date(h.timestamp).toLocaleDateString('es-CL')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {items.length === 0 && (
        <div style={{
          marginTop: '20px',
          padding: '32px 20px',
          background: C.surface,
          border: `1px dashed ${C.border}`,
          borderRadius: '10px',
          textAlign: 'center',
        }}>
          <Package size={32} color={C.textDim} style={{ margin: '0 auto 12px' }} />
          <p style={{ margin: 0, color: C.textDim, fontSize: '13px' }}>
            Aún no hay ítems en tu inventario.<br />
            Usa el botón <ScanLine size={12} style={{ verticalAlign: 'middle' }} /> para escanear o + para agregar manualmente.
          </p>
        </div>
      )}
    </div>
  );
}

// ============== INVENTORY ==============
function InventoryView({ items, stats, onSelectItem, onAdd, getLoanedQty }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let res = items;
    if (filter !== 'all') res = res.filter(i => i.category === filter);
    if (search.trim()) {
      const s = search.toLowerCase();
      res = res.filter(i =>
        (i.name || '').toLowerCase().includes(s) ||
        (i.brand || '').toLowerCase().includes(s) ||
        (i.location || '').toLowerCase().includes(s) ||
        (i.barcode || '').includes(s)
      );
    }
    return res;
  }, [items, filter, search]);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700, letterSpacing: '-0.01em' }}>Inventario</h2>
        <span style={{ fontSize: '12px', color: C.textDim, fontFamily: '"JetBrains Mono", monospace' }}>{filtered.length} ítem{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Búsqueda */}
      <div style={{ position: 'relative', marginBottom: '12px' }}>
        <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: C.textDim }} />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar por nombre, marca, ubicación..."
          style={{
            width: '100%',
            padding: '11px 12px 11px 38px',
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: '10px',
            color: C.text,
            fontSize: '14px',
            fontFamily: 'inherit',
            boxSizing: 'border-box',
            outline: 'none',
          }}
        />
      </div>

      {/* Filtros de categoría */}
      <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', marginBottom: '16px', paddingBottom: '4px' }}>
        <FilterChip label="Todo" active={filter === 'all'} onClick={() => setFilter('all')} count={items.length} />
        {Object.entries(CATEGORIES).map(([key, cat]) => {
          const count = items.filter(i => i.category === key).length;
          return (
            <FilterChip
              key={key}
              label={cat.label}
              active={filter === key}
              onClick={() => setFilter(key)}
              count={count}
              color={cat.color}
            />
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div style={{
          padding: '40px 20px',
          background: C.surface,
          border: `1px dashed ${C.border}`,
          borderRadius: '10px',
          textAlign: 'center',
          color: C.textDim,
          fontSize: '13px',
        }}>
          {search || filter !== 'all'
            ? 'Sin resultados con esos filtros'
            : 'Aún no hay ítems en esta categoría'}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filtered.map(item => (
            <ItemRow key={item.id} item={item} onClick={() => onSelectItem(item)} stats={stats} getLoanedQty={getLoanedQty} />
          ))}
        </div>
      )}
    </div>
  );
}

function ItemRow({ item, onClick, stats, getLoanedQty }) {
  const cat = CATEGORIES[item.category] || CATEGORIES.reactivo;
  const Icon = cat.icon;
  const total = parseFloat(item.quantity) || 0;
  const loaned = getLoanedQty ? getLoanedQty(item.id) : 0;
  const available = total - loaned;
  const minStock = parseFloat(item.minStock) || 0;
  const isLow = minStock > 0 && available <= minStock;
  const isExpired = stats.expired.includes(item);
  const isExpiring = stats.expiring.includes(item) && !isExpired;

  return (
    <button
      onClick={onClick}
      style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderLeft: `3px solid ${isExpired ? C.danger : isLow || isExpiring ? C.warn : cat.color}`,
        borderRadius: '10px',
        padding: '12px 14px',
        textAlign: 'left',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        color: C.text,
        fontFamily: 'inherit',
      }}
    >
      <div style={{
        width: '40px', height: '40px',
        borderRadius: '8px',
        background: item.photo ? 'transparent' : `${cat.color}25`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        flexShrink: 0,
      }}>
        {item.photo ? (
          <img src={item.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <Icon size={20} color={cat.color} />
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '14px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.name}
        </div>
        <div style={{ fontSize: '11px', color: C.textDim, marginTop: '2px' }}>
          {item.brand && <span>{item.brand} · </span>}
          <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>
            {available} {item.unit}
          </span>
          {loaned > 0 && (
            <span style={{ color: C.info, marginLeft: '4px' }}>
              (+{loaned} prestado{loaned !== 1 ? 's' : ''})
            </span>
          )}
          {item.location && <span> · {item.location}</span>}
        </div>
        {(isExpired || isLow || isExpiring) && (
          <div style={{ fontSize: '10px', marginTop: '4px', color: isExpired ? C.danger : C.warn, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <AlertTriangle size={11} />
            {isExpired ? 'VENCIDO' : isLow && isExpiring ? 'Stock bajo · Por vencer' : isLow ? 'Stock bajo' : 'Por vencer'}
          </div>
        )}
        {/* Pictogramas GHS en miniatura */}
        {item.ghsPictograms?.length > 0 && (
          <div style={{ display: 'flex', gap: '3px', marginTop: '6px', flexWrap: 'wrap' }}>
            {item.ghsPictograms.slice(0, 5).map(key => (
              <GHSIcon key={key} pictogram={key} size={18} />
            ))}
            {item.ghsPictograms.length > 5 && (
              <span style={{ fontSize: '10px', color: C.textDim, marginLeft: '2px' }}>+{item.ghsPictograms.length - 5}</span>
            )}
          </div>
        )}
      </div>
      <ChevronRight size={16} color={C.textDim} />
    </button>
  );
}

// ============== SCAN ==============
function ScanView({ onResult, onCancel, onManualAdd }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);
  const [detected, setDetected] = useState(null);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [supportsBarcode, setSupportsBarcode] = useState(false);
  const detectionInterval = useRef(null);

  useEffect(() => {
    const hasBarcodeDetector = 'BarcodeDetector' in window;
    setSupportsBarcode(hasBarcodeDetector);

    (async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (e) {
        setError('No se pudo acceder a la cámara. Verifica los permisos del navegador.');
      }
    })();

    return () => {
      if (detectionInterval.current) clearInterval(detectionInterval.current);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach(t => t.stop());
    };
  }, [stream]);

  useEffect(() => {
    if (!stream || !supportsBarcode || detected) return;
    try {
      const detector = new window.BarcodeDetector({
        formats: ['ean_13', 'ean_8', 'code_128', 'code_39', 'qr_code', 'upc_a', 'upc_e', 'codabar', 'itf']
      });
      detectionInterval.current = setInterval(async () => {
        if (!videoRef.current || videoRef.current.readyState !== 4) return;
        try {
          const barcodes = await detector.detect(videoRef.current);
          if (barcodes.length > 0) {
            setDetected(barcodes[0].rawValue);
            if (detectionInterval.current) clearInterval(detectionInterval.current);
            // vibración si está disponible
            if (navigator.vibrate) navigator.vibrate(150);
          }
        } catch (err) {
          // silenciar errores de detección frame por frame
        }
      }, 400);
    } catch (e) {
      // ignorar
    }
    return () => {
      if (detectionInterval.current) clearInterval(detectionInterval.current);
    };
  }, [stream, supportsBarcode, detected]);

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return null;
    const v = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(v, 0, 0);
    // Reducir tamaño para no inflar storage
    const scaled = document.createElement('canvas');
    const maxW = 480;
    const ratio = Math.min(1, maxW / canvas.width);
    scaled.width = canvas.width * ratio;
    scaled.height = canvas.height * ratio;
    scaled.getContext('2d').drawImage(canvas, 0, 0, scaled.width, scaled.height);
    return scaled.toDataURL('image/jpeg', 0.65);
  };

  const handleConfirm = () => {
    const photo = capturePhoto();
    setCapturedPhoto(photo);
    onResult(detected, photo);
  };

  const handlePhotoOnly = () => {
    const photo = capturePhoto();
    setCapturedPhoto(photo);
    onResult(null, photo);
  };

  if (error) {
    return (
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700 }}>Escanear</h2>
          <button onClick={onCancel} style={iconBtn}><X size={20} color={C.text} /></button>
        </div>
        <div style={{
          padding: '32px 20px',
          background: C.surface,
          border: `1px solid ${C.danger}`,
          borderRadius: '10px',
          textAlign: 'center',
        }}>
          <AlertTriangle size={28} color={C.danger} style={{ margin: '0 auto 10px' }} />
          <p style={{ margin: '0 0 14px', fontSize: '13px' }}>{error}</p>
          <button
            onClick={onManualAdd}
            style={{
              background: C.accent,
              color: C.bg,
              border: 'none',
              padding: '10px 18px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >Agregar manualmente</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700 }}>Escanear envase</h2>
        <button onClick={onCancel} style={iconBtn}><X size={20} color={C.text} /></button>
      </div>

      {/* Vista de cámara */}
      <div style={{
        position: 'relative',
        background: '#000',
        borderRadius: '14px',
        overflow: 'hidden',
        aspectRatio: '3/4',
        marginBottom: '16px',
        border: `1px solid ${C.border}`,
      }}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {/* Overlay de marco */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70%',
          aspectRatio: '4/3',
          border: `2px solid ${detected ? C.accent : 'rgba(255,255,255,0.7)'}`,
          borderRadius: '8px',
          pointerEvents: 'none',
          boxShadow: detected ? `0 0 0 9999px rgba(0,0,0,0.4), 0 0 20px ${C.accent}` : '0 0 0 9999px rgba(0,0,0,0.4)',
          transition: 'all 0.2s',
        }} />

        {/* Indicador de detección */}
        {detected && (
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: C.accent,
            color: C.bg,
            padding: '8px 14px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <Check size={14} /> Código detectado
          </div>
        )}

        {/* Indicador de búsqueda */}
        {!detected && supportsBarcode && (
          <div style={{
            position: 'absolute',
            top: '14px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,0.6)',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '14px',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <ScanLine size={12} /> Buscando código de barras...
          </div>
        )}

        {!supportsBarcode && (
          <div style={{
            position: 'absolute',
            top: '14px',
            left: '14px',
            right: '14px',
            background: 'rgba(0,0,0,0.7)',
            color: C.warn,
            padding: '8px 12px',
            borderRadius: '8px',
            fontSize: '11px',
            textAlign: 'center',
          }}>
            Este navegador no detecta códigos de barras automáticamente. Toma la foto y registra manualmente.
          </div>
        )}
      </div>

      {/* Código detectado */}
      {detected && (
        <div style={{
          background: C.surface,
          border: `1px solid ${C.accent}`,
          borderRadius: '10px',
          padding: '12px 14px',
          marginBottom: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: '11px', color: C.textDim, fontFamily: '"JetBrains Mono", monospace', letterSpacing: '0.05em' }}>CÓDIGO DETECTADO</div>
            <div style={{ fontSize: '15px', fontWeight: 600, fontFamily: '"JetBrains Mono", monospace', marginTop: '2px' }}>{detected}</div>
          </div>
        </div>
      )}

      {/* Botones de acción */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {detected && (
          <button onClick={handleConfirm} style={primaryBtn}>
            <Check size={18} /> Confirmar y continuar
          </button>
        )}
        <button onClick={handlePhotoOnly} style={detected ? secondaryBtn : primaryBtn}>
          <ImageIcon size={18} /> {detected ? 'Solo capturar foto' : 'Capturar foto y registrar manualmente'}
        </button>
        <button onClick={onCancel} style={ghostBtn}>Cancelar</button>
      </div>
    </div>
  );
}

// ============== SCAN RESULT MODAL ==============
function ScanResultModal({ result, onClose, onIncoming, onOutgoing }) {
  const [mode, setMode] = useState(null); // 'in' o 'out'
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const item = result.item;
  const cat = CATEGORIES[item.category] || CATEGORIES.reactivo;

  return (
    <div style={modalBackdrop} onClick={onClose}>
      <div style={modalSheet} onClick={e => e.stopPropagation()}>
        <div style={{ width: '36px', height: '4px', background: C.border, borderRadius: '2px', margin: '0 auto 14px' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          {item.photo ? (
            <img src={item.photo} alt="" style={{ width: '52px', height: '52px', borderRadius: '8px', objectFit: 'cover' }} />
          ) : (
            <div style={{
              width: '52px', height: '52px',
              borderRadius: '8px',
              background: `${cat.color}25`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <cat.icon size={24} color={cat.color} />
            </div>
          )}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '11px', color: C.accent, fontWeight: 700, letterSpacing: '0.04em' }}>✓ ÍTEM RECONOCIDO</div>
            <div style={{ fontSize: '17px', fontWeight: 700, marginTop: '2px' }}>{item.name}</div>
            <div style={{ fontSize: '12px', color: C.textDim, fontFamily: '"JetBrains Mono", monospace' }}>
              Stock actual: {item.quantity} {item.unit}
            </div>
          </div>
        </div>

        {!mode ? (
          <>
            <p style={{ fontSize: '13px', color: C.textDim, marginBottom: '14px' }}>¿Qué deseas registrar?</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <button onClick={() => setMode('in')} style={{
                background: 'rgba(111,207,151,0.12)',
                border: `1px solid ${C.accent}`,
                borderRadius: '12px',
                padding: '20px 14px',
                color: C.accent,
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: '14px',
                fontWeight: 600,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}>
                <ArrowUp size={26} />
                Incorporación
                <span style={{ fontSize: '11px', fontWeight: 400, color: C.textDim }}>+ al stock</span>
              </button>
              <button onClick={() => setMode('out')} style={{
                background: 'rgba(229,91,91,0.12)',
                border: `1px solid ${C.danger}`,
                borderRadius: '12px',
                padding: '20px 14px',
                color: C.danger,
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: '14px',
                fontWeight: 600,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}>
                <ArrowDown size={26} />
                Uso
                <span style={{ fontSize: '11px', fontWeight: 400, color: C.textDim }}>− del stock</span>
              </button>
            </div>
            <button onClick={onClose} style={{ ...ghostBtn, marginTop: '14px', width: '100%' }}>Cancelar</button>
          </>
        ) : (
          <>
            <div style={{ marginBottom: '14px' }}>
              <Label>Cantidad a {mode === 'in' ? 'incorporar' : 'usar'} ({item.unit})</Label>
              <input
                type="number"
                step="any"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="0"
                autoFocus
                style={inputStyle}
              />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <Label>Nota (opcional)</Label>
              <input
                type="text"
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder={mode === 'in' ? 'Ej: Compra OC-2024-15' : 'Ej: Práctica de microbiología'}
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setMode(null)} style={{ ...ghostBtn, flex: 1 }}>Atrás</button>
              <button
                onClick={() => {
                  if (!amount || parseFloat(amount) <= 0) return;
                  if (mode === 'in') onIncoming(amount, note);
                  else onOutgoing(amount, note);
                }}
                style={{ ...primaryBtn, flex: 2, background: mode === 'in' ? C.accent : C.danger, color: C.bg }}
              >
                Confirmar
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ============== EDIT ITEM ==============
function EditItemView({ initial, onSave, onCancel }) {
  const [data, setData] = useState({
    name: '', category: 'reactivo', brand: '', barcode: '',
    quantity: '', unit: 'g', minStock: '', location: '',
    expiry: '', notes: '', photo: '',
    sdsUrl: '', ghsPictograms: [], // nuevos campos
    ...initial,
  });
  const [pdfFile, setPdfFile] = useState(null); // File object pendiente de guardar
  const [pdfStatus, setPdfStatus] = useState(null); // 'present' | 'pending' | null

  // Verificar si ya hay un PDF guardado para este ítem
  useEffect(() => {
    if (data.id) {
      hasPdf(data.id).then(present => {
        if (present) setPdfStatus('present');
      });
    }
  }, [data.id]);

  const update = (k, v) => setData({ ...data, [k]: v });

  const togglePictogram = (key) => {
    const current = data.ghsPictograms || [];
    if (current.includes(key)) {
      update('ghsPictograms', current.filter(p => p !== key));
    } else {
      update('ghsPictograms', [...current, key]);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      // Reescalar
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxW = 480;
        const ratio = Math.min(1, maxW / img.width);
        canvas.width = img.width * ratio;
        canvas.height = img.height * ratio;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        update('photo', canvas.toDataURL('image/jpeg', 0.65));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handlePdfUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      alert('El archivo debe ser un PDF.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('El archivo es demasiado grande (máximo 10 MB).');
      return;
    }
    setPdfFile(file);
    setPdfStatus('pending');
  };

  const handleRemovePdf = async () => {
    if (data.id) await deletePdf(data.id);
    setPdfFile(null);
    setPdfStatus(null);
  };

  const canSave = data.name && data.category && data.unit;

  const handleSave = async () => {
    if (!canSave) return;
    // Generar id aquí si es nuevo, para poder asociar el PDF antes de guardar
    const itemToSave = { ...data };
    if (!itemToSave.id) {
      itemToSave.id = `i${Date.now()}`;
    }
    // Guardar PDF en IndexedDB si hay uno pendiente
    if (pdfFile) {
      await savePdf(itemToSave.id, pdfFile, pdfFile.name);
    }
    onSave(itemToSave);
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700 }}>
          {data.id ? 'Editar ítem' : 'Nuevo ítem'}
        </h2>
        <button onClick={onCancel} style={iconBtn}><X size={20} color={C.text} /></button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Foto */}
        <div>
          <Label>Foto del envase</Label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '72px', height: '72px',
              borderRadius: '10px',
              background: data.photo ? 'transparent' : C.surface,
              border: `1px solid ${C.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              flexShrink: 0,
            }}>
              {data.photo ? (
                <img src={data.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <ImageIcon size={24} color={C.textDim} />
              )}
            </div>
            <label style={{ ...secondaryBtn, cursor: 'pointer', margin: 0 }}>
              <Camera size={16} />
              {data.photo ? 'Cambiar foto' : 'Tomar foto'}
              <input type="file" accept="image/*" capture="environment" onChange={handlePhotoUpload} style={{ display: 'none' }} />
            </label>
          </div>
        </div>

        {/* Nombre */}
        <Field label="Nombre *" value={data.name} onChange={v => update('name', v)} placeholder="Ej: D-Glucosa anhidra" />

        {/* Categoría */}
        <div>
          <Label>Categoría *</Label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            {Object.entries(CATEGORIES).map(([key, cat]) => {
              const Icon = cat.icon;
              const active = data.category === key;
              return (
                <button
                  key={key}
                  onClick={() => update('category', key)}
                  style={{
                    background: active ? `${cat.color}25` : C.surface,
                    border: `1px solid ${active ? cat.color : C.border}`,
                    borderRadius: '8px',
                    padding: '10px',
                    color: active ? cat.color : C.text,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    fontSize: '13px',
                    fontWeight: active ? 600 : 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}>
                  <Icon size={16} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <Field label="Marca / Proveedor" value={data.brand} onChange={v => update('brand', v)} placeholder="Ej: Sigma-Aldrich" />

        <Field label="Código de barras / SKU" value={data.barcode} onChange={v => update('barcode', v)} placeholder="Ej: 7501234567890" mono />

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' }}>
          <Field label="Cantidad" type="number" value={data.quantity} onChange={v => update('quantity', v)} placeholder="100" />
          <div>
            <Label>Unidad *</Label>
            <select value={data.unit} onChange={e => update('unit', e.target.value)} style={inputStyle}>
              {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>

        <Field label="Stock mínimo (alerta)" type="number" value={data.minStock} onChange={v => update('minStock', v)} placeholder="10 (deja vacío si no aplica)" />

        <Field label="Ubicación" value={data.location} onChange={v => update('location', v)} placeholder="Ej: Estante A3, repisa 2" />

        <Field label="Fecha de vencimiento" type="date" value={data.expiry} onChange={v => update('expiry', v)} />

        <div>
          <Label>Notas</Label>
          <textarea
            value={data.notes}
            onChange={e => update('notes', e.target.value)}
            placeholder="Cualquier información adicional..."
            rows={3}
            style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
          />
        </div>

        {/* ====== SECCIÓN DE SEGURIDAD (SDS) ====== */}
        <div style={{
          marginTop: '8px',
          padding: '14px',
          background: 'rgba(229,91,91,0.06)',
          border: `1px solid ${C.border}`,
          borderRadius: '10px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Shield size={18} color={C.danger} />
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 700 }}>Información de Seguridad (SDS)</h3>
          </div>

          {/* Pictogramas GHS */}
          <div style={{ marginBottom: '14px' }}>
            <Label>Pictogramas GHS de peligro</Label>
            <p style={{ fontSize: '11px', color: C.textDim, margin: '0 0 10px' }}>
              Selecciona los pictogramas que aparecen en el envase
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {Object.entries(GHS_PICTOGRAMS).map(([key, pic]) => {
                const active = (data.ghsPictograms || []).includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => togglePictogram(key)}
                    style={{
                      padding: '10px 6px',
                      background: active ? 'rgba(212,12,26,0.12)' : C.surface,
                      border: `1.5px solid ${active ? '#D40C1A' : C.border}`,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px',
                      opacity: active ? 1 : 0.65,
                    }}
                  >
                    <GHSIcon pictogram={key} size={36} />
                    <span style={{ fontSize: '10px', color: active ? '#D40C1A' : C.textDim, fontWeight: active ? 700 : 500, textAlign: 'center', lineHeight: 1.2 }}>
                      {pic.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* URL de la SDS */}
          <Field
            label="Enlace web a la SDS (opcional)"
            value={data.sdsUrl}
            onChange={v => update('sdsUrl', v)}
            placeholder="https://www.sigmaaldrich.com/CL/es/sds/..."
            mono
          />

          {/* PDF de la SDS */}
          <div style={{ marginTop: '12px' }}>
            <Label>Archivo PDF de la SDS (offline)</Label>
            {pdfStatus === 'present' && !pdfFile ? (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                background: 'rgba(111,207,151,0.10)',
                border: `1px solid ${C.accent}40`,
                borderRadius: '8px',
              }}>
                <FileText size={18} color={C.accent} />
                <span style={{ flex: 1, fontSize: '12px', color: C.text }}>
                  PDF guardado y disponible offline
                </span>
                <button onClick={handleRemovePdf} style={{
                  background: 'transparent', border: 'none', color: C.danger,
                  cursor: 'pointer', padding: '4px', fontFamily: 'inherit',
                }}>
                  <Trash2 size={14} />
                </button>
              </div>
            ) : pdfFile ? (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                background: 'rgba(230,162,60,0.10)',
                border: `1px solid ${C.warn}40`,
                borderRadius: '8px',
              }}>
                <FileText size={18} color={C.warn} />
                <span style={{ flex: 1, fontSize: '12px', color: C.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {pdfFile.name} (se guardará al confirmar)
                </span>
                <button onClick={() => { setPdfFile(null); setPdfStatus(null); }} style={{
                  background: 'transparent', border: 'none', color: C.textDim,
                  cursor: 'pointer', padding: '4px',
                }}>
                  <X size={14} />
                </button>
              </div>
            ) : (
              <label style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px',
                background: C.surface,
                border: `1px dashed ${C.border}`,
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '12px',
                color: C.textDim,
              }}>
                <Upload size={16} />
                Subir PDF (máx 10 MB)
                <input type="file" accept="application/pdf" onChange={handlePdfUpload} style={{ display: 'none' }} />
              </label>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button onClick={onCancel} style={{ ...ghostBtn, flex: 1 }}>Cancelar</button>
          <button onClick={handleSave} disabled={!canSave} style={{
            ...primaryBtn,
            flex: 2,
            opacity: canSave ? 1 : 0.45,
            cursor: canSave ? 'pointer' : 'not-allowed',
          }}>
            <Check size={16} /> Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

// ============== ITEM DETAIL ==============
function ItemDetailView({ item, history, loans, getAvailableQty, getLoanedQty, onBack, onEdit, onDelete, onAddStock, onUseStock, onLoan, onReturnLoan }) {
  const cat = CATEGORIES[item.category] || CATEGORIES.reactivo;
  const Icon = cat.icon;
  const [showMovement, setShowMovement] = useState(null); // 'in' | 'out'
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [pdfAvailable, setPdfAvailable] = useState(false);

  // Verificar si hay PDF de SDS guardado para este ítem
  useEffect(() => {
    if (item.id) {
      hasPdf(item.id).then(setPdfAvailable);
    }
  }, [item.id]);

  const openPdf = async () => {
    const pdf = await getPdf(item.id);
    if (pdf && pdf.blob) {
      const url = URL.createObjectURL(pdf.blob);
      window.open(url, '_blank');
      // Liberar URL después de un tiempo prudente
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    }
  };

  const total = parseFloat(item.quantity) || 0;
  const loaned = getLoanedQty ? getLoanedQty(item.id) : 0;
  const available = getAvailableQty ? getAvailableQty(item) : total;
  const minStock = parseFloat(item.minStock) || 0;
  const isLow = minStock > 0 && available <= minStock;
  const isExpired = item.expiry && new Date(item.expiry) < new Date();
  const daysUntilExpiry = item.expiry ? Math.ceil((new Date(item.expiry) - new Date()) / 86400000) : null;
  const activeLoans = (loans || []).filter(l => l.status === 'active');

  const handleMovement = (type) => {
    if (!amount || parseFloat(amount) <= 0) return;
    if (type === 'in') onAddStock(item.id, amount, note);
    else onUseStock(item.id, amount, note);
    setShowMovement(null);
    setAmount('');
    setNote('');
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <button onClick={onBack} style={ghostBtn}>← Inventario</button>
        <div style={{ display: 'flex', gap: '4px' }}>
          <button onClick={onEdit} style={iconBtn}><Edit3 size={18} color={C.text} /></button>
          <button onClick={onDelete} style={iconBtn}><Trash2 size={18} color={C.danger} /></button>
        </div>
      </div>

      {/* Encabezado */}
      <div style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: '14px',
        padding: '18px',
        marginBottom: '14px',
      }}>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
          <div style={{
            width: '72px', height: '72px',
            borderRadius: '10px',
            background: item.photo ? 'transparent' : `${cat.color}25`,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            {item.photo ? (
              <img src={item.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <Icon size={32} color={cat.color} />
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <span style={{
              display: 'inline-block',
              padding: '2px 8px',
              background: `${cat.color}25`,
              color: cat.color,
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}>{cat.label}</span>
            <h3 style={{ margin: 0, fontSize: '19px', fontWeight: 700, lineHeight: 1.2 }}>{item.name}</h3>
            {item.brand && <p style={{ margin: '4px 0 0', fontSize: '13px', color: C.textDim }}>{item.brand}</p>}
          </div>
        </div>

        {/* Stock destacado: disponible / prestado / total */}
        <div style={{
          marginTop: '16px',
          padding: '14px',
          background: C.bg,
          borderRadius: '10px',
          border: isLow ? `1px solid ${C.warn}` : `1px solid ${C.border}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: loaned > 0 ? '10px' : '0' }}>
            <span style={{
              fontSize: '32px',
              fontWeight: 700,
              color: isLow ? C.warn : C.accent,
              fontFamily: '"JetBrains Mono", monospace',
              lineHeight: 1,
            }}>{available}</span>
            <span style={{ fontSize: '14px', color: C.textDim, fontFamily: '"JetBrains Mono", monospace' }}>{item.unit}</span>
            <span style={{ fontSize: '11px', color: C.textDim, marginLeft: '6px' }}>disponibles</span>
            {minStock > 0 && (
              <span style={{ marginLeft: 'auto', fontSize: '11px', color: isLow ? C.warn : C.textDim }}>
                {isLow ? '⚠ Bajo mínimo' : `Mín: ${minStock} ${item.unit}`}
              </span>
            )}
          </div>
          {loaned > 0 && (
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '10px',
              borderTop: `1px dashed ${C.border}`,
              fontSize: '12px',
            }}>
              <span style={{ color: C.textDim, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ArrowRightLeft size={12} /> Prestado afuera
              </span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', color: C.info, fontWeight: 600 }}>
                {loaned} {item.unit}
              </span>
            </div>
          )}
          {loaned > 0 && (
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '6px',
              fontSize: '11px',
              color: C.textDim,
            }}>
              <span>Total en libros</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{total} {item.unit}</span>
            </div>
          )}
        </div>

        {/* Botones rápidos: incorporar, usar, prestar */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px', marginTop: '12px' }}>
          <button onClick={() => setShowMovement('in')} style={{
            background: 'rgba(111,207,151,0.12)',
            border: `1px solid ${C.accent}`,
            color: C.accent,
            padding: '11px 6px',
            borderRadius: '10px',
            fontFamily: 'inherit',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
          }}>
            <ArrowUp size={16} /> Incorporar
          </button>
          <button onClick={() => setShowMovement('out')} style={{
            background: 'rgba(229,91,91,0.12)',
            border: `1px solid ${C.danger}`,
            color: C.danger,
            padding: '11px 6px',
            borderRadius: '10px',
            fontFamily: 'inherit',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
          }}>
            <ArrowDown size={16} /> Usar
          </button>
          <button onClick={onLoan} disabled={available <= 0} style={{
            background: available > 0 ? 'rgba(74,158,255,0.12)' : C.surface,
            border: `1px solid ${available > 0 ? C.info : C.border}`,
            color: available > 0 ? C.info : C.textDim,
            padding: '11px 6px',
            borderRadius: '10px',
            fontFamily: 'inherit',
            fontSize: '12px',
            fontWeight: 600,
            cursor: available > 0 ? 'pointer' : 'not-allowed',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            opacity: available > 0 ? 1 : 0.5,
          }}>
            <ArrowRightLeft size={16} /> Prestar
          </button>
        </div>
      </div>

      {/* Préstamos activos de este ítem */}
      {activeLoans.length > 0 && (
        <>
          <h3 style={{ margin: '0 0 10px', fontSize: '14px', fontWeight: 700, color: C.textDim, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Préstamos activos ({activeLoans.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
            {activeLoans.map(loan => (
              <LoanCard key={loan.id} loan={loan} onClick={() => onReturnLoan(loan)} compact />
            ))}
          </div>
        </>
      )}

      {/* Detalles */}
      <div style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: '14px',
        padding: '6px 0',
        marginBottom: '14px',
      }}>
        {item.location && <DetailRow label="Ubicación" value={item.location} />}
        {item.barcode && <DetailRow label="Código" value={item.barcode} mono />}
        {item.expiry && (
          <DetailRow
            label="Vence"
            value={`${new Date(item.expiry).toLocaleDateString('es-CL')}${daysUntilExpiry !== null ? ` (${isExpired ? 'venció hace' : 'en'} ${Math.abs(daysUntilExpiry)} día${Math.abs(daysUntilExpiry) !== 1 ? 's' : ''})` : ''}`}
            color={isExpired ? C.danger : daysUntilExpiry <= 30 ? C.warn : null}
          />
        )}
        {item.notes && <DetailRow label="Notas" value={item.notes} />}
      </div>

      {/* ====== SECCIÓN DE SEGURIDAD (SDS) ====== */}
      {(item.ghsPictograms?.length > 0 || item.sdsUrl || pdfAvailable) && (
        <div style={{
          background: 'rgba(229,91,91,0.06)',
          border: `1px solid rgba(229,91,91,0.25)`,
          borderRadius: '14px',
          padding: '14px',
          marginBottom: '14px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Shield size={18} color={C.danger} />
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: C.danger }}>SEGURIDAD (SDS)</h3>
          </div>

          {/* Pictogramas grandes */}
          {item.ghsPictograms?.length > 0 && (
            <div style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {item.ghsPictograms.map(key => {
                  const pic = GHS_PICTOGRAMS[key];
                  if (!pic) return null;
                  return (
                    <div key={key} style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px',
                      minWidth: '64px',
                    }}>
                      <GHSIcon pictogram={key} size={44} />
                      <span style={{ fontSize: '10px', color: C.text, fontWeight: 600, textAlign: 'center', lineHeight: 1.2 }}>
                        {pic.short}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Botones de SDS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {pdfAvailable && (
              <button onClick={openPdf} style={{
                background: C.accent,
                color: C.bg,
                border: 'none',
                padding: '11px 14px',
                borderRadius: '10px',
                fontFamily: 'inherit',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}>
                <FileText size={16} /> Ver SDS (PDF guardado)
              </button>
            )}
            {item.sdsUrl && (
              <a
                href={item.sdsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: pdfAvailable ? C.surface : C.accent,
                  color: pdfAvailable ? C.text : C.bg,
                  border: pdfAvailable ? `1px solid ${C.border}` : 'none',
                  padding: '11px 14px',
                  borderRadius: '10px',
                  fontFamily: 'inherit',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  textDecoration: 'none',
                }}
              >
                <ExternalLink size={16} /> Ver SDS online
              </a>
            )}
          </div>
        </div>
      )}

      {/* Historial */}
      {history.length > 0 && (
        <>
          <h3 style={{ margin: '0 0 10px', fontSize: '14px', fontWeight: 700, color: C.textDim, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Historial ({history.length})
          </h3>
          <div style={{
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: '10px',
            overflow: 'hidden',
          }}>
            {history.slice(0, 20).map((h, i) => (
              <div key={h.id} style={{
                padding: '10px 14px',
                borderBottom: i < Math.min(history.length, 20) - 1 ? `1px solid ${C.border}` : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}>
                <div style={{
                  width: '28px', height: '28px',
                  borderRadius: '6px',
                  background: h.type === 'out' ? 'rgba(229,91,91,0.15)' : 'rgba(111,207,151,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {h.type === 'out' ? <ArrowDown size={14} color={C.danger} /> : <ArrowUp size={14} color={C.accent} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>
                    {h.type === 'in' ? '+' : h.type === 'create' ? '★ ' : '−'}{h.amount} {h.unit}
                  </div>
                  {h.note && <div style={{ fontSize: '11px', color: C.textDim, marginTop: '1px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.note}</div>}
                </div>
                <div style={{ fontSize: '10px', color: C.textDim, fontFamily: '"JetBrains Mono", monospace', textAlign: 'right' }}>
                  {new Date(h.timestamp).toLocaleDateString('es-CL')}<br />
                  {new Date(h.timestamp).toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Modal movimiento */}
      {showMovement && (
        <div style={modalBackdrop} onClick={() => setShowMovement(null)}>
          <div style={modalSheet} onClick={e => e.stopPropagation()}>
            <div style={{ width: '36px', height: '4px', background: C.border, borderRadius: '2px', margin: '0 auto 14px' }} />
            <h3 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 700 }}>
              {showMovement === 'in' ? 'Incorporar al stock' : 'Registrar uso'}
            </h3>
            <div style={{ marginBottom: '12px' }}>
              <Label>Cantidad ({item.unit})</Label>
              <input
                type="number"
                step="any"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="0"
                autoFocus
                style={inputStyle}
              />
            </div>
            <div style={{ marginBottom: '14px' }}>
              <Label>Nota (opcional)</Label>
              <input
                type="text"
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder={showMovement === 'in' ? 'Ej: OC-2024-15' : 'Ej: Práctica martes'}
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setShowMovement(null)} style={{ ...ghostBtn, flex: 1 }}>Cancelar</button>
              <button onClick={() => handleMovement(showMovement)} style={{
                ...primaryBtn,
                flex: 2,
                background: showMovement === 'in' ? C.accent : C.danger,
                color: C.bg,
              }}>Confirmar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============== REPORTS ==============
function ReportsView({ items, history, stats }) {
  const exportCSV = () => {
    const headers = ['Nombre', 'Categoría', 'Marca', 'Cantidad', 'Unidad', 'Stock mínimo', 'Ubicación', 'Vence', 'Código', 'Notas'];
    const rows = items.map(i => [
      i.name, CATEGORIES[i.category]?.label || i.category,
      i.brand || '', i.quantity || 0, i.unit || '', i.minStock || '',
      i.location || '', i.expiry || '', i.barcode || '', (i.notes || '').replace(/\n/g, ' ')
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inventario-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const byCategory = Object.keys(CATEGORIES).map(key => ({
    key,
    ...CATEGORIES[key],
    count: items.filter(i => i.category === key).length,
  }));

  const lastWeek = Date.now() - 7 * 86400000;
  const recentMovements = history.filter(h => h.timestamp > lastWeek);
  const movementsIn = recentMovements.filter(h => h.type === 'in').length;
  const movementsOut = recentMovements.filter(h => h.type === 'out').length;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '18px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700 }}>Reportes</h2>
        <button onClick={exportCSV} style={{ ...secondaryBtn, padding: '8px 14px' }}>
          <Download size={14} /> CSV
        </button>
      </div>

      <SectionHeader title="Última semana" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '18px' }}>
        <KPIBox label="Incorporaciones" value={movementsIn} color={C.accent} sub="últimos 7 días" />
        <KPIBox label="Usos" value={movementsOut} color={C.danger} sub="últimos 7 días" />
      </div>

      <SectionHeader title="Distribución por categoría" />
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: '10px', marginBottom: '18px' }}>
        {byCategory.map((c, i) => {
          const Icon = c.icon;
          const total = items.length || 1;
          const pct = (c.count / total) * 100;
          return (
            <div key={c.key} style={{
              padding: '12px 14px',
              borderBottom: i < byCategory.length - 1 ? `1px solid ${C.border}` : 'none',
              display: 'grid',
              gridTemplateColumns: 'auto 1fr auto',
              alignItems: 'center',
              gap: '12px',
            }}>
              <Icon size={18} color={c.color} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 500 }}>{c.label}</div>
                <div style={{ marginTop: '4px', height: '4px', background: C.border, borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: c.color, transition: 'width 0.3s' }} />
                </div>
              </div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '13px', fontWeight: 700, color: c.color, minWidth: '32px', textAlign: 'right' }}>{c.count}</div>
            </div>
          );
        })}
      </div>

      <SectionHeader title="Estado actual" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <StatusBox label="Vencidos" count={stats.expired.length} color={C.danger} />
        <StatusBox label="Stock bajo" count={stats.lowStock.length} color={C.warn} />
        <StatusBox label="Próximos a vencer (30d)" count={stats.expiring.length} color={C.warn} />
      </div>
    </div>
  );
}

// ============== COMPONENTES COMUNES ==============
function NavBtn({ icon: Icon, label, active, onClick, badge }) {
  return (
    <button onClick={onClick} style={{
      background: 'transparent',
      border: 'none',
      padding: '12px 6px',
      cursor: 'pointer',
      color: active ? C.accent : C.textDim,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '3px',
      fontFamily: 'inherit',
      position: 'relative',
    }}>
      <div style={{ position: 'relative' }}>
        <Icon size={20} />
        {badge > 0 && (
          <span style={{
            position: 'absolute',
            top: '-6px',
            right: '-10px',
            background: C.accent,
            color: C.bg,
            fontSize: '9px',
            fontWeight: 700,
            padding: '1px 5px',
            borderRadius: '8px',
            minWidth: '14px',
            textAlign: 'center',
            lineHeight: 1.2,
            fontFamily: '"JetBrains Mono", monospace',
          }}>{badge}</span>
        )}
      </div>
      <span style={{ fontSize: '10px', fontWeight: active ? 600 : 500 }}>{label}</span>
    </button>
  );
}

function KPIBox({ label, value, color, sub }) {
  return (
    <div style={{
      background: C.surface,
      border: `1px solid ${C.border}`,
      borderRadius: '10px',
      padding: '14px',
    }}>
      <div style={{ fontSize: '11px', color: C.textDim, fontFamily: '"JetBrains Mono", monospace', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontSize: '28px', fontWeight: 700, color, marginTop: '4px', lineHeight: 1, fontFamily: '"JetBrains Mono", monospace' }}>{value}</div>
      {sub && <div style={{ fontSize: '11px', color: C.textDim, marginTop: '2px' }}>{sub}</div>}
    </div>
  );
}

function SectionHeader({ title }) {
  return (
    <h3 style={{
      margin: '0 0 10px',
      fontSize: '11px',
      fontWeight: 700,
      color: C.textDim,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      fontFamily: '"JetBrains Mono", monospace',
    }}>{title}</h3>
  );
}

function AlertCard({ icon: Icon, color, title, subtitle, onClick }) {
  return (
    <button onClick={onClick} style={{
      background: `${color}12`,
      border: `1px solid ${color}40`,
      borderLeft: `3px solid ${color}`,
      borderRadius: '10px',
      padding: '12px 14px',
      textAlign: 'left',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: C.text,
      fontFamily: 'inherit',
      width: '100%',
    }}>
      <Icon size={18} color={color} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '13px', fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: '11px', color: C.textDim, marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{subtitle}</div>
      </div>
      <ChevronRight size={16} color={C.textDim} />
    </button>
  );
}

function FilterChip({ label, active, onClick, count, color }) {
  return (
    <button onClick={onClick} style={{
      padding: '7px 14px',
      background: active ? (color || C.accent) : C.surface,
      color: active ? C.bg : C.text,
      border: `1px solid ${active ? (color || C.accent) : C.border}`,
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 600,
      cursor: 'pointer',
      fontFamily: 'inherit',
      whiteSpace: 'nowrap',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      flexShrink: 0,
    }}>
      {label}
      {count !== undefined && (
        <span style={{
          fontSize: '10px',
          background: active ? 'rgba(0,0,0,0.18)' : C.border,
          padding: '1px 6px',
          borderRadius: '8px',
          fontWeight: 700,
        }}>{count}</span>
      )}
    </button>
  );
}

function DetailRow({ label, value, color, mono }) {
  return (
    <div style={{
      padding: '10px 16px',
      borderBottom: `1px solid ${C.border}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '12px',
    }}>
      <span style={{ fontSize: '12px', color: C.textDim, flexShrink: 0 }}>{label}</span>
      <span style={{
        fontSize: '13px',
        color: color || C.text,
        textAlign: 'right',
        fontFamily: mono ? '"JetBrains Mono", monospace' : 'inherit',
        fontWeight: color ? 600 : 400,
      }}>{value}</span>
    </div>
  );
}

function StatusBox({ label, count, color }) {
  return (
    <div style={{
      background: C.surface,
      border: `1px solid ${C.border}`,
      borderLeft: `3px solid ${color}`,
      borderRadius: '10px',
      padding: '12px 16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <span style={{ fontSize: '13px', fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: '18px', fontWeight: 700, color, fontFamily: '"JetBrains Mono", monospace' }}>{count}</span>
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', placeholder, mono }) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ ...inputStyle, fontFamily: mono ? '"JetBrains Mono", monospace' : inputStyle.fontFamily }}
      />
    </div>
  );
}

function Label({ children }) {
  return (
    <div style={{
      fontSize: '11px',
      color: C.textDim,
      marginBottom: '6px',
      fontFamily: '"JetBrains Mono", monospace',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      fontWeight: 600,
    }}>{children}</div>
  );
}

// ============== ESTILOS COMUNES ==============
const inputStyle = {
  width: '100%',
  padding: '11px 12px',
  background: C.surfaceLight,
  border: `1px solid ${C.border}`,
  borderRadius: '8px',
  color: C.text,
  fontSize: '14px',
  fontFamily: '"Inter", -apple-system, system-ui, sans-serif',
  boxSizing: 'border-box',
  outline: 'none',
};

const primaryBtn = {
  background: C.accent,
  color: C.bg,
  border: 'none',
  padding: '12px 18px',
  borderRadius: '10px',
  fontSize: '14px',
  fontWeight: 700,
  cursor: 'pointer',
  fontFamily: 'inherit',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
};

const secondaryBtn = {
  background: C.surface,
  color: C.text,
  border: `1px solid ${C.border}`,
  padding: '12px 18px',
  borderRadius: '10px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  fontFamily: 'inherit',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
};

const ghostBtn = {
  background: 'transparent',
  color: C.textDim,
  border: 'none',
  padding: '10px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 500,
  cursor: 'pointer',
  fontFamily: 'inherit',
};

const iconBtn = {
  background: C.surface,
  border: `1px solid ${C.border}`,
  borderRadius: '8px',
  padding: '8px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const modalBackdrop = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.6)',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'center',
  zIndex: 200,
  padding: '0',
};

const modalSheet = {
  background: C.surface,
  borderTop: `1px solid ${C.border}`,
  borderRadius: '20px 20px 0 0',
  width: '100%',
  maxWidth: '480px',
  padding: '14px 20px 28px',
  maxHeight: '85vh',
  overflowY: 'auto',
};


// ============== LOANS VIEW ==============
function LoansView({ loans, stats, onSelectLoan, onCancelLoan, onSelectItemForLoan }) {
  const [tab, setTab] = useState('active');

  const activeLoans = loans.filter(l => l.status === 'active');
  const returnedLoans = loans.filter(l => l.status === 'returned')
    .sort((a, b) => (b.returnDate || 0) - (a.returnDate || 0));

  const overdueIds = new Set((stats.overdueLoans || []).map(l => l.id));
  const dueSoonIds = new Set((stats.dueSoonLoans || []).map(l => l.id));

  // Ordenar activos: vencidos primero, luego por vencer, luego resto
  const sortedActive = [...activeLoans].sort((a, b) => {
    const aOver = overdueIds.has(a.id) ? 0 : dueSoonIds.has(a.id) ? 1 : 2;
    const bOver = overdueIds.has(b.id) ? 0 : dueSoonIds.has(b.id) ? 1 : 2;
    if (aOver !== bOver) return aOver - bOver;
    return (a.expectedReturn ? new Date(a.expectedReturn).getTime() : Infinity) -
           (b.expectedReturn ? new Date(b.expectedReturn).getTime() : Infinity);
  });

  const visibleLoans = tab === 'active' ? sortedActive : returnedLoans;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '14px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700, letterSpacing: '-0.01em' }}>Préstamos</h2>
        <button onClick={onSelectItemForLoan} style={{
          background: C.accent,
          color: C.bg,
          border: 'none',
          padding: '8px 14px',
          borderRadius: '8px',
          fontFamily: 'inherit',
          fontSize: '12px',
          fontWeight: 700,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <Plus size={14} /> Nuevo
        </button>
      </div>

      <p style={{ fontSize: '12px', color: C.textDim, marginTop: 0, marginBottom: '14px' }}>
        Para registrar un nuevo préstamo, ve al ítem en el inventario y toca "Prestar".
      </p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '14px' }}>
        <FilterChip label={`Activos`} active={tab === 'active'} onClick={() => setTab('active')} count={activeLoans.length} />
        <FilterChip label={`Historial`} active={tab === 'history'} onClick={() => setTab('history')} count={returnedLoans.length} />
      </div>

      {/* Avisos para activos */}
      {tab === 'active' && (stats.overdueLoans?.length > 0 || stats.dueSoonLoans?.length > 0) && (
        <div style={{ marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {stats.overdueLoans?.length > 0 && (
            <div style={{
              background: 'rgba(229,91,91,0.12)',
              border: `1px solid ${C.danger}40`,
              borderLeft: `3px solid ${C.danger}`,
              borderRadius: '10px',
              padding: '10px 12px',
              fontSize: '12px',
              color: C.danger,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <AlertTriangle size={14} />
              {stats.overdueLoans.length} préstamo{stats.overdueLoans.length > 1 ? 's' : ''} vencido{stats.overdueLoans.length > 1 ? 's' : ''}
            </div>
          )}
          {stats.dueSoonLoans?.length > 0 && (
            <div style={{
              background: 'rgba(230,162,60,0.12)',
              border: `1px solid ${C.warn}40`,
              borderLeft: `3px solid ${C.warn}`,
              borderRadius: '10px',
              padding: '10px 12px',
              fontSize: '12px',
              color: C.warn,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <Clock size={14} />
              {stats.dueSoonLoans.length} próximo{stats.dueSoonLoans.length > 1 ? 's' : ''} a vencer
            </div>
          )}
        </div>
      )}

      {visibleLoans.length === 0 ? (
        <div style={{
          padding: '40px 20px',
          background: C.surface,
          border: `1px dashed ${C.border}`,
          borderRadius: '10px',
          textAlign: 'center',
          color: C.textDim,
          fontSize: '13px',
        }}>
          {tab === 'active'
            ? 'No hay préstamos activos. Para crear uno, ve a un ítem del inventario y toca "Prestar".'
            : 'Sin préstamos retornados aún.'}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {visibleLoans.map(loan => (
            <LoanCard
              key={loan.id}
              loan={loan}
              isOverdue={overdueIds.has(loan.id)}
              isDueSoon={dueSoonIds.has(loan.id)}
              onClick={() => loan.status === 'active' ? onSelectLoan(loan) : null}
              onDelete={() => onCancelLoan(loan.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ============== LOAN CARD ==============
function LoanCard({ loan, isOverdue, isDueSoon, onClick, onDelete, compact }) {
  const cat = CATEGORIES[loan.itemCategory] || CATEGORIES.reactivo;
  const Icon = cat.icon;
  const isReturned = loan.status === 'returned';
  const accentColor = isReturned ? C.textDim : isOverdue ? C.danger : isDueSoon ? C.warn : cat.color;
  const expectedDate = loan.expectedReturn ? new Date(loan.expectedReturn) : null;
  const now = new Date();
  const daysDiff = expectedDate ? Math.ceil((expectedDate - now) / 86400000) : null;

  return (
    <div style={{
      background: C.surface,
      border: `1px solid ${C.border}`,
      borderLeft: `3px solid ${accentColor}`,
      borderRadius: '10px',
      padding: compact ? '10px 12px' : '12px 14px',
      cursor: onClick && !isReturned ? 'pointer' : 'default',
      opacity: isReturned ? 0.7 : 1,
    }}
    onClick={onClick && !isReturned ? onClick : undefined}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
        <div style={{
          width: '36px', height: '36px',
          borderRadius: '8px',
          background: `${cat.color}25`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={18} color={cat.color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '2px' }}>
            {loan.itemName}
          </div>
          <div style={{ fontSize: '11px', color: C.textDim, fontFamily: '"JetBrains Mono", monospace' }}>
            {loan.amount} {loan.unit}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px', fontSize: '11px', color: C.text }}>
            <MapPin size={11} color={C.textDim} />
            {loan.destination}
            {loan.requester && <span style={{ color: C.textDim }}> · {loan.requester}</span>}
          </div>
          {!isReturned && expectedDate && (
            <div style={{
              fontSize: '10px',
              marginTop: '4px',
              color: isOverdue ? C.danger : isDueSoon ? C.warn : C.textDim,
              fontWeight: isOverdue || isDueSoon ? 700 : 400,
            }}>
              {isOverdue
                ? `⚠ Vencido hace ${Math.abs(daysDiff)} día${Math.abs(daysDiff) !== 1 ? 's' : ''}`
                : daysDiff === 0
                  ? '⏰ Vence hoy'
                  : daysDiff > 0
                    ? `Vence en ${daysDiff} día${daysDiff !== 1 ? 's' : ''} (${expectedDate.toLocaleDateString('es-CL')})`
                    : `Esperado: ${expectedDate.toLocaleDateString('es-CL')}`}
            </div>
          )}
          {isReturned && loan.returnDate && (
            <div style={{ fontSize: '10px', marginTop: '4px', color: C.textDim }}>
              ✓ Retornado el {new Date(loan.returnDate).toLocaleDateString('es-CL')}
            </div>
          )}
        </div>
        {!compact && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' }}>
            {!isReturned && (
              <button
                onClick={(e) => { e.stopPropagation(); onClick && onClick(); }}
                style={{
                  background: C.accent,
                  color: C.bg,
                  border: 'none',
                  borderRadius: '6px',
                  padding: '6px 10px',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <RotateCcw size={11} /> Retorno
              </button>
            )}
            {onDelete && (
              <button
                onClick={(e) => { e.stopPropagation(); onDelete(); }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: C.textDim,
                  cursor: 'pointer',
                  padding: '4px',
                }}
              >
                <Trash2 size={12} />
              </button>
            )}
          </div>
        )}
      </div>
      {loan.notes && !compact && (
        <div style={{
          marginTop: '8px',
          paddingTop: '8px',
          borderTop: `1px solid ${C.border}`,
          fontSize: '11px',
          color: C.textDim,
          fontStyle: 'italic',
        }}>
          "{loan.notes}"
        </div>
      )}
    </div>
  );
}

// ============== LOAN FORM MODAL ==============
function LoanFormModal({ item, getAvailableQty, frequentDestinations, frequentRequesters, onClose, onConfirm }) {
  const available = getAvailableQty(item);
  const isEquipment = item.category === 'equipo';
  const [amount, setAmount] = useState(isEquipment ? '1' : '');
  const [destination, setDestination] = useState('');
  const [requester, setRequester] = useState('');
  const [expectedReturn, setExpectedReturn] = useState(() => {
    // Por defecto, 7 días desde hoy
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().slice(0, 10);
  });
  const [notes, setNotes] = useState('');
  const [showDestSuggestions, setShowDestSuggestions] = useState(false);
  const [showReqSuggestions, setShowReqSuggestions] = useState(false);

  const filteredDestinations = frequentDestinations.filter(d =>
    d.toLowerCase().includes(destination.toLowerCase()) && d.toLowerCase() !== destination.toLowerCase()
  ).slice(0, 5);

  const filteredRequesters = frequentRequesters.filter(r =>
    r.toLowerCase().includes(requester.toLowerCase()) && r.toLowerCase() !== requester.toLowerCase()
  ).slice(0, 5);

  const canConfirm = amount && parseFloat(amount) > 0 && parseFloat(amount) <= available && destination.trim();

  return (
    <div style={modalBackdrop} onClick={onClose}>
      <div style={modalSheet} onClick={e => e.stopPropagation()}>
        <div style={{ width: '36px', height: '4px', background: C.border, borderRadius: '2px', margin: '0 auto 14px' }} />

        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontSize: '11px', color: C.accent, fontWeight: 700, letterSpacing: '0.04em' }}>NUEVO PRÉSTAMO</div>
          <div style={{ fontSize: '17px', fontWeight: 700, marginTop: '2px' }}>{item.name}</div>
          <div style={{ fontSize: '11px', color: C.textDim, fontFamily: '"JetBrains Mono", monospace', marginTop: '2px' }}>
            Disponible: {available} {item.unit}
          </div>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <Label>Cantidad a prestar ({item.unit})</Label>
          <input
            type="number"
            step="any"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="0"
            autoFocus
            style={inputStyle}
          />
          {amount && parseFloat(amount) > available && (
            <div style={{ fontSize: '11px', color: C.danger, marginTop: '4px' }}>
              ⚠ Excede la cantidad disponible
            </div>
          )}
        </div>

        <div style={{ marginBottom: '12px', position: 'relative' }}>
          <Label>Laboratorio o unidad destino *</Label>
          <input
            type="text"
            value={destination}
            onChange={e => { setDestination(e.target.value); setShowDestSuggestions(true); }}
            onFocus={() => setShowDestSuggestions(true)}
            onBlur={() => setTimeout(() => setShowDestSuggestions(false), 200)}
            placeholder="Ej: Laboratorio de Microbiología"
            style={inputStyle}
          />
          {showDestSuggestions && filteredDestinations.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: C.surfaceLight,
              border: `1px solid ${C.border}`,
              borderRadius: '8px',
              marginTop: '4px',
              zIndex: 10,
              maxHeight: '180px',
              overflowY: 'auto',
            }}>
              {filteredDestinations.map(d => (
                <button
                  key={d}
                  onClick={() => { setDestination(d); setShowDestSuggestions(false); }}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    color: C.text,
                    padding: '10px 12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontFamily: 'inherit',
                  }}
                >{d}</button>
              ))}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '12px', position: 'relative' }}>
          <Label>Persona responsable</Label>
          <input
            type="text"
            value={requester}
            onChange={e => { setRequester(e.target.value); setShowReqSuggestions(true); }}
            onFocus={() => setShowReqSuggestions(true)}
            onBlur={() => setTimeout(() => setShowReqSuggestions(false), 200)}
            placeholder="Ej: Dr. Pérez"
            style={inputStyle}
          />
          {showReqSuggestions && filteredRequesters.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: C.surfaceLight,
              border: `1px solid ${C.border}`,
              borderRadius: '8px',
              marginTop: '4px',
              zIndex: 10,
              maxHeight: '180px',
              overflowY: 'auto',
            }}>
              {filteredRequesters.map(r => (
                <button
                  key={r}
                  onClick={() => { setRequester(r); setShowReqSuggestions(false); }}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    color: C.text,
                    padding: '10px 12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontFamily: 'inherit',
                  }}
                >{r}</button>
              ))}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '12px' }}>
          <Label>Fecha estimada de retorno</Label>
          <input
            type="date"
            value={expectedReturn}
            onChange={e => setExpectedReturn(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <Label>Notas (opcional)</Label>
          <input
            type="text"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Ej: Proyecto de tesis, Práctica laboratorio 5..."
            style={inputStyle}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={onClose} style={{ ...ghostBtn, flex: 1 }}>Cancelar</button>
          <button
            onClick={() => canConfirm && onConfirm(amount, destination, requester, expectedReturn, notes)}
            disabled={!canConfirm}
            style={{
              ...primaryBtn,
              flex: 2,
              opacity: canConfirm ? 1 : 0.45,
              cursor: canConfirm ? 'pointer' : 'not-allowed',
            }}
          >
            <Share2 size={16} /> Registrar préstamo
          </button>
        </div>
      </div>
    </div>
  );
}

// ============== RETURN LOAN MODAL ==============
function ReturnLoanModal({ loan, onClose, onConfirm }) {
  const cat = CATEGORIES[loan.itemCategory] || CATEGORIES.reactivo;
  const Icon = cat.icon;
  const expectedDate = loan.expectedReturn ? new Date(loan.expectedReturn) : null;
  const loanDate = new Date(loan.loanDate);
  const daysSinceLoan = Math.floor((Date.now() - loan.loanDate) / 86400000);

  return (
    <div style={modalBackdrop} onClick={onClose}>
      <div style={modalSheet} onClick={e => e.stopPropagation()}>
        <div style={{ width: '36px', height: '4px', background: C.border, borderRadius: '2px', margin: '0 auto 14px' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
          <div style={{
            width: '48px', height: '48px',
            borderRadius: '10px',
            background: `${cat.color}25`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Icon size={22} color={cat.color} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '11px', color: C.accent, fontWeight: 700, letterSpacing: '0.04em' }}>RETORNAR PRÉSTAMO</div>
            <div style={{ fontSize: '16px', fontWeight: 700, marginTop: '2px' }}>{loan.itemName}</div>
          </div>
        </div>

        {/* Resumen del préstamo */}
        <div style={{
          background: C.bg,
          border: `1px solid ${C.border}`,
          borderRadius: '10px',
          padding: '12px 14px',
          marginBottom: '16px',
          fontSize: '13px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ color: C.textDim }}>Cantidad prestada</span>
            <span style={{ fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}>{loan.amount} {loan.unit}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ color: C.textDim }}>Destino</span>
            <span>{loan.destination}</span>
          </div>
          {loan.requester && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: C.textDim }}>Responsable</span>
              <span>{loan.requester}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ color: C.textDim }}>Prestado el</span>
            <span>{loanDate.toLocaleDateString('es-CL')} ({daysSinceLoan} día{daysSinceLoan !== 1 ? 's' : ''})</span>
          </div>
          {expectedDate && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: C.textDim }}>Retorno estimado</span>
              <span>{expectedDate.toLocaleDateString('es-CL')}</span>
            </div>
          )}
        </div>

        <p style={{ fontSize: '12px', color: C.textDim, marginBottom: '16px', lineHeight: 1.5 }}>
          Al confirmar el retorno, los <strong style={{ color: C.text }}>{loan.amount} {loan.unit}</strong> volverán al stock disponible.
          Si el laboratorio prestatario consumió parte del material, esa diferencia se asume y deberá ser repuesta por el solicitante.
        </p>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={onClose} style={{ ...ghostBtn, flex: 1 }}>Cancelar</button>
          <button
            onClick={onConfirm}
            style={{
              ...primaryBtn,
              flex: 2,
              background: C.accent,
              color: C.bg,
            }}
          >
            <Check size={16} /> Confirmar retorno
          </button>
        </div>
      </div>
    </div>
  );
}

// Montar la app en el DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
