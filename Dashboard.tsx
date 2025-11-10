import React, { useState, useEffect, useMemo } from 'react';
import { type Shipment, type TrackingUpdate } from '../types';
import { TRACKING_STATUSES } from '../constants';
import { Search, ArrowUpDown, Edit, PlusCircle, Trash2, Wand2, AlertTriangle, X, Save, FileClock, Pencil, Clock, Package } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  
  const [newTrackingId, setNewTrackingId] = useState('');
  const [newRecipientName, setNewRecipientName] = useState('');
  const [newOrigin, setNewOrigin] = useState('');
  const [newDestination, setNewDestination] = useState('');

  const [updateTrackingId, setUpdateTrackingId] = useState('');
  const [updateStatus, setUpdateStatus] = useState(TRACKING_STATUSES[0]);
  const [updateLocation, setUpdateLocation] = useState('');
  
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const [allShipments, setAllShipments] = useState<Shipment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortDirection, setSortDirection] = useState<'desc' | 'asc'>('desc');
  
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [shipmentToDelete, setShipmentToDelete] = useState<string | null>(null);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [shipmentToEdit, setShipmentToEdit] = useState<Shipment | null>(null);
  const [editRecipientName, setEditRecipientName] = useState('');
  const [editOrigin, setEditOrigin] = useState('');
  const [editDestination, setEditDestination] = useState('');

  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [shipmentForHistory, setShipmentForHistory] = useState<Shipment | null>(null);

  const [editingHistoryEntry, setEditingHistoryEntry] = useState<TrackingUpdate | null>(null);
  const [editedStatus, setEditedStatus] = useState('');
  const [editedLocation, setEditedLocation] = useState('');
  const [editedTimestamp, setEditedTimestamp] = useState('');

  const [deletingHistoryEntry, setDeletingHistoryEntry] = useState<TrackingUpdate | null>(null);

  const loadShipments = () => {
    try {
      const storedShipments = localStorage.getItem('shipments');
      setAllShipments(storedShipments ? JSON.parse(storedShipments) : []);
    } catch (e) {
      console.error("Failed to load or parse shipments from localStorage", e);
      setAllShipments([]);
    }
  };
  
  useEffect(() => {
    if (isAuthenticated) {
      loadShipments();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);


  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect password. Please try again.');
    }
  };
  
  const handleGenerateId = () => {
    const uniqueId = `APC${Date.now()}${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setNewTrackingId(uniqueId);
  };

  const handleCreateShipment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTrackingId.trim() || !newRecipientName.trim() || !newOrigin.trim() || !newDestination.trim()) {
      setMessage({ text: 'Error: All fields are required.', type: 'error' });
      return;
    }

    const shipments = allShipments;
    if (shipments.some(s => s.id.toLowerCase() === newTrackingId.trim().toLowerCase())) {
      setMessage({ text: `Error: Shipment with ID #${newTrackingId.trim()} already exists.`, type: 'error' });
      return;
    }

    const newShipment: Shipment = {
        id: newTrackingId.trim(),
        recipientName: newRecipientName.trim(),
        origin: newOrigin.trim(),
        destination: newDestination.trim(),
        history: [{
            timestamp: new Date().toISOString(),
            status: TRACKING_STATUSES[0],
            location: 'Shipment created and pending pickup.',
        }],
    };
    const updatedShipments = [...shipments, newShipment];
    localStorage.setItem('shipments', JSON.stringify(updatedShipments));
    setAllShipments(updatedShipments);
    setMessage({ text: `Success: Shipment #${newTrackingId.trim()} has been created.`, type: 'success' });
    setNewTrackingId(''); setNewRecipientName(''); setNewOrigin(''); setNewDestination('');
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateTrackingId.trim() || !updateLocation.trim()) {
        setMessage({text: 'Error: Tracking ID and Location cannot be empty.', type: 'error'});
        return;
    }

    const existingShipmentIndex = allShipments.findIndex(s => s.id.toLowerCase() === updateTrackingId.trim().toLowerCase());
    if (existingShipmentIndex > -1) {
        const newUpdate: TrackingUpdate = {
            timestamp: new Date().toISOString(),
            status: updateStatus,
            location: updateLocation,
        };
        const updatedShipments = [...allShipments];
        updatedShipments[existingShipmentIndex].history.push(newUpdate);
        localStorage.setItem('shipments', JSON.stringify(updatedShipments));
        setAllShipments(updatedShipments);
        setMessage({text: `Success: Tracking status for #${updateTrackingId.trim()} has been updated.`, type: 'success'});
        setUpdateTrackingId(''); setUpdateStatus(TRACKING_STATUSES[0]); setUpdateLocation('');
    } else {
        setMessage({text: `Error: Shipment with ID #${updateTrackingId.trim()} not found.`, type: 'error'});
    }
  };
  
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shipmentToEdit) return;

    const updatedShipments = allShipments.map(s => s.id === shipmentToEdit.id ? { ...s, recipientName: editRecipientName.trim(), origin: editOrigin.trim(), destination: editDestination.trim() } : s);
    localStorage.setItem('shipments', JSON.stringify(updatedShipments));
    setAllShipments(updatedShipments);
    setMessage({ text: `Success: Shipment #${shipmentToEdit.id} has been updated.`, type: 'success' });
    closeEditModal();
  };

  const handleDeleteShipment = () => {
    if (!shipmentToDelete) return;
    const updatedShipments = allShipments.filter(s => s.id !== shipmentToDelete);
    localStorage.setItem('shipments', JSON.stringify(updatedShipments));
    setAllShipments(updatedShipments);
    setMessage({ text: `Success: Shipment #${shipmentToDelete} has been deleted.`, type: 'success' });
    closeDeleteConfirmation();
  };

  const openDeleteConfirmation = (id: string) => { setShipmentToDelete(id); setIsDeleteModalOpen(true); };
  const closeDeleteConfirmation = () => { setIsDeleteModalOpen(false); setShipmentToDelete(null); };
  
  const openEditModal = (shipment: Shipment) => {
    setShipmentToEdit(shipment);
    setEditRecipientName(shipment.recipientName || '');
    setEditOrigin(shipment.origin || '');
    setEditDestination(shipment.destination || '');
    setIsEditModalOpen(true);
  };
  const closeEditModal = () => { setIsEditModalOpen(false); setShipmentToEdit(null); };

  const toDateTimeLocal = (isoString: string) => {
    const date = new Date(isoString);
    const tzoffset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - tzoffset).toISOString().slice(0, 16);
  };

  const openHistoryModal = (shipment: Shipment) => { setShipmentForHistory(shipment); setIsHistoryModalOpen(true); };
  const closeHistoryModal = () => { setIsHistoryModalOpen(false); setShipmentForHistory(null); setEditingHistoryEntry(null); setDeletingHistoryEntry(null); };

  const startEditingHistoryEntry = (entry: TrackingUpdate) => {
    setDeletingHistoryEntry(null);
    setEditingHistoryEntry(entry);
    setEditedStatus(entry.status);
    setEditedLocation(entry.location);
    setEditedTimestamp(toDateTimeLocal(entry.timestamp));
  };
  const cancelEditingHistoryEntry = () => setEditingHistoryEntry(null);
  
  const startDeletingHistoryEntry = (entry: TrackingUpdate) => {
    setEditingHistoryEntry(null);
    setDeletingHistoryEntry(entry);
  };

  const handleHistoryEntryUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shipmentForHistory || !editingHistoryEntry) return;

    const updatedEntry: TrackingUpdate = { ...editingHistoryEntry, status: editedStatus, location: editedLocation, timestamp: new Date(editedTimestamp).toISOString() };
    const updatedHistory = shipmentForHistory.history.map(entry => entry.timestamp === editingHistoryEntry.timestamp ? updatedEntry : entry);
    const updatedShipment = { ...shipmentForHistory, history: updatedHistory };
    const updatedShipments = allShipments.map(s => s.id === updatedShipment.id ? updatedShipment : s);
    
    localStorage.setItem('shipments', JSON.stringify(updatedShipments));
    setAllShipments(updatedShipments);
    setShipmentForHistory(updatedShipment);
    setEditingHistoryEntry(null);
    setMessage({ text: 'Shipment history updated successfully.', type: 'success' });
  };

  const handleHistoryEntryDelete = (timestampToDelete: string) => {
    if (!shipmentForHistory) return;
    const updatedHistory = shipmentForHistory.history.filter(entry => entry.timestamp !== timestampToDelete);
    const updatedShipment = { ...shipmentForHistory, history: updatedHistory };
    const updatedShipments = allShipments.map(s => s.id === updatedShipment.id ? updatedShipment : s);

    localStorage.setItem('shipments', JSON.stringify(updatedShipments));
    setAllShipments(updatedShipments);
    setShipmentForHistory(updatedShipment);
    setDeletingHistoryEntry(null);
    setMessage({ text: 'Shipment history entry deleted.', type: 'success' });
  };

  const filteredAndSortedShipments = useMemo(() => {
    return allShipments
      .filter(s => s.id.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        const getMostRecentTime = (history: TrackingUpdate[]) => {
            if (!history || history.length === 0) return 0;
            return Math.max(...history.map(h => new Date(h.timestamp).getTime()));
        };
        const timeA = getMostRecentTime(a.history);
        const timeB = getMostRecentTime(b.history);
        return sortDirection === 'desc' ? timeB - timeA : timeA - timeB;
      });
  }, [allShipments, searchTerm, sortDirection]);

  if (!isAuthenticated) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 pt-20">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-dark mb-6">CEO Dashboard Login</h2>
        <form onSubmit={handleAuth} className="space-y-4">
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" placeholder="Password"/>
          {authError && <p className="text-sm text-red-600">{authError}</p>}
          <button type="submit" className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-opacity-90 font-semibold transition-all">Login</button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="pt-20">
      <section className="relative py-32 bg-gray-800 text-white text-center" style={{ backgroundImage: "url('https://picsum.photos/1920/400?grayscale&random=10')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">CEO Dashboard</h1>
          <p className="mt-4 text-xl">Manage Shipment Tracking</p>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div id="form-container" className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-dark mb-6 flex items-center gap-3"><PlusCircle /> Create New Shipment</h2>
              <form onSubmit={handleCreateShipment} className="space-y-4">
                  <div className="mt-1 flex gap-2">
                    <input type="text" id="newTrackingId" value={newTrackingId} onChange={(e) => setNewTrackingId(e.target.value)} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" placeholder="New Tracking ID" required />
                    <button type="button" onClick={handleGenerateId} className="flex-shrink-0 flex items-center gap-2 bg-gray-100 text-gray-700 text-sm font-semibold px-4 py-2 rounded-md hover:bg-gray-200" aria-label="Generate new ID"><Wand2 size={16} /> Generate</button>
                  </div>
                  <input type="text" value={newRecipientName} onChange={(e) => setNewRecipientName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required placeholder="Recipient Name" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" value={newOrigin} onChange={(e) => setNewOrigin(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required placeholder="Origin" />
                    <input type="text" value={newDestination} onChange={(e) => setNewDestination(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required placeholder="Destination" />
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-3 px-4 rounded-md hover:bg-opacity-90 font-semibold">Create Shipment</button>
              </form>
            </div>
            
            <div id="update-form" className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-dark mb-6 flex items-center gap-3"><Edit /> Add Tracking Update</h2>
              <form onSubmit={handleUpdateSubmit} className="space-y-4">
                  <input type="text" value={updateTrackingId} onChange={(e) => setUpdateTrackingId(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Tracking ID to update" required />
                  <select value={updateStatus} onChange={(e) => setUpdateStatus(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md">{TRACKING_STATUSES.map(s => <option key={s}>{s}</option>)}</select>
                  <textarea rows={2} value={updateLocation} onChange={(e) => setUpdateLocation(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Update Location / Description" required></textarea>
                  <button type="submit" className="w-full bg-dark text-white py-3 px-4 rounded-md hover:bg-opacity-90 font-semibold">Add Update</button>
              </form>
            </div>
          </div>
          
          {message && <div className={`max-w-7xl mx-auto p-4 mb-12 rounded-md text-sm ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{message.text}</div>}

          <div className="max-w-7xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-dark mb-6">Managed Shipments ({filteredAndSortedShipments.length})</h2>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-grow"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} /><input type="text" placeholder="Filter by Tracking ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-md" /></div>
                <button onClick={() => setSortDirection(prev => prev === 'desc' ? 'asc' : 'desc')} className="flex items-center justify-center gap-2 px-4 py-2 border rounded-md text-sm font-medium bg-white hover:bg-gray-50"><ArrowUpDown size={16} /> Sort ({sortDirection === 'desc' ? 'Newest' : 'Oldest'})</button>
            </div>

            <div className="space-y-4">
                {filteredAndSortedShipments.length > 0 ? filteredAndSortedShipments.map(shipment => {
                    const latestUpdate = shipment.history.length > 0 
                      ? shipment.history.reduce((latest, current) => new Date(current.timestamp) > new Date(latest.timestamp) ? current : latest) 
                      : null;
                    
                    return (
                      <div key={shipment.id} className="p-4 border rounded-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50">
                          <div className="flex-grow">
                              <button onClick={() => openHistoryModal(shipment)} className="font-bold text-primary text-left hover:underline">{shipment.id}</button>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 text-sm mt-1">
                                <p>To: <span className="font-semibold">{shipment.recipientName || 'N/A'}</span></p>
                                <p className="truncate">Route: {shipment.origin || 'N/A'} &rarr; {shipment.destination || 'N/A'}</p>
                                <p>Status: <span className="font-normal">{latestUpdate?.status || 'N/A'}</span></p>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">Updated: {latestUpdate ? new Date(latestUpdate.timestamp).toLocaleString() : 'N/A'}</p>
                          </div>
                          <div className="flex items-center gap-2 self-start sm:self-center flex-shrink-0">
                              <button onClick={() => openEditModal(shipment)} className="flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-md hover:bg-primary/20"><Edit size={14} /> Edit</button>
                              <button onClick={() => openDeleteConfirmation(shipment.id)} className="flex items-center gap-2 bg-red-100 text-red-600 text-sm font-semibold px-4 py-2 rounded-md hover:bg-red-200"><Trash2 size={14} /> Delete</button>
                          </div>
                      </div>
                    );
                }) : <p className="text-center text-gray-500 py-8">No shipments found.</p>}
            </div>
          </div>
        </div>
      </section>

      {isDeleteModalOpen && shipmentToDelete && <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={closeDeleteConfirmation}><div className="bg-white rounded-lg p-8 max-w-md w-full" onClick={e => e.stopPropagation()}><div className="flex justify-between items-start mb-4"><h3 className="text-2xl font-bold flex items-center gap-3"><AlertTriangle className="text-red-500" /> Confirm Deletion</h3><button onClick={closeDeleteConfirmation}><X size={24} /></button></div><p className="mb-6">Delete shipment <span className="font-bold text-primary">{shipmentToDelete}</span>? This cannot be undone.</p><div className="flex justify-end gap-4"><button onClick={closeDeleteConfirmation} className="px-6 py-2 rounded-md bg-gray-200 font-semibold hover:bg-gray-300">Cancel</button><button onClick={handleDeleteShipment} className="px-6 py-2 rounded-md bg-red-600 text-white font-semibold hover:bg-red-700">Confirm</button></div></div></div>}
      
      {isEditModalOpen && shipmentToEdit && <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={closeEditModal}><div className="bg-white rounded-lg p-8 max-w-lg w-full" onClick={e => e.stopPropagation()}><div className="flex justify-between items-start mb-6"><h3 className="text-2xl font-bold flex items-center gap-3"><Edit /> Edit Shipment</h3><button onClick={closeEditModal}><X size={24} /></button></div><p className="mb-4">Editing details for <span className="font-bold text-primary">{shipmentToEdit.id}</span>.</p><form onSubmit={handleEditSubmit} className="space-y-4"><input type="text" value={editRecipientName} onChange={e => setEditRecipientName(e.target.value)} className="mt-1 block w-full px-3 py-2 border rounded-md" required placeholder="Recipient Name" /><input type="text" value={editOrigin} onChange={e => setEditOrigin(e.target.value)} className="mt-1 block w-full px-3 py-2 border rounded-md" required placeholder="Origin" /><input type="text" value={editDestination} onChange={e => setEditDestination(e.target.value)} className="mt-1 block w-full px-3 py-2 border rounded-md" required placeholder="Destination" /><div className="flex justify-end gap-4 pt-4"><button type="button" onClick={closeEditModal} className="px-6 py-2 rounded-md bg-gray-200 font-semibold hover:bg-gray-300">Cancel</button><button type="submit" className="flex items-center px-6 py-2 rounded-md bg-primary text-white font-semibold hover:bg-opacity-90"><Save size={16} className="mr-2"/> Save</button></div></form></div></div>}

      {isHistoryModalOpen && shipmentForHistory && <div className="fixed inset-0 bg-black bg-opacity-50 z-[100] flex items-center justify-center p-4" onClick={closeHistoryModal}><div className="bg-white rounded-lg p-8 max-w-3xl w-full h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}><div className="flex-shrink-0 flex justify-between items-start mb-6"><h3 className="text-2xl font-bold text-dark flex items-center gap-3"><FileClock /> Shipment History</h3><button onClick={closeHistoryModal} className="text-gray-400 hover:text-gray-600"><X size={24} /></button></div><p className="flex-shrink-0 text-gray-600 mb-4">Managing history for <span className="font-bold text-primary">{shipmentForHistory.id}</span>.</p><div className="flex-grow overflow-y-auto pr-2 -mr-2"><ul className="space-y-4">{shipmentForHistory.history.slice().sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(entry => (<li key={entry.timestamp}>{editingHistoryEntry?.timestamp === entry.timestamp ? (<form onSubmit={handleHistoryEntryUpdate} className="bg-primary/5 p-4 rounded-md border border-primary space-y-3"><select value={editedStatus} onChange={e => setEditedStatus(e.target.value)} className="block w-full p-2 border rounded-md">{TRACKING_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}</select><input type="text" value={editedLocation} onChange={e => setEditedLocation(e.target.value)} placeholder="Location / Description" className="block w-full p-2 border rounded-md" required /><input type="datetime-local" value={editedTimestamp} onChange={e => setEditedTimestamp(e.target.value)} className="block w-full p-2 border rounded-md" required /><div className="flex justify-end gap-2"><button type="button" onClick={cancelEditingHistoryEntry} className="px-4 py-1 rounded bg-gray-200 text-sm font-semibold">Cancel</button><button type="submit" className="px-4 py-1 rounded bg-primary text-white text-sm font-semibold">Save</button></div></form>) : (<div className="p-2 border rounded-md flex justify-between items-start gap-2 group"><div className="flex items-start space-x-3 flex-grow"><span className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center ring-4 ring-white flex-shrink-0"><Package className="h-5 w-5 text-primary" /></span><div><p className="font-semibold text-dark">{entry.status}</p><p className="text-sm text-gray-600">{entry.location}</p><div className="mt-1 flex items-center text-xs text-gray-500"><Clock size={14} className="mr-1.5"/>{new Date(entry.timestamp).toLocaleString()}</div></div></div><div className="flex-shrink-0">{deletingHistoryEntry?.timestamp === entry.timestamp ? (<div className="flex items-center gap-2"><button onClick={() => handleHistoryEntryDelete(entry.timestamp)} className="px-3 py-1 rounded bg-red-600 text-white text-xs font-semibold hover:bg-red-700">Confirm</button><button onClick={() => setDeletingHistoryEntry(null)} className="px-3 py-1 rounded bg-gray-200 text-xs font-semibold hover:bg-gray-300">Cancel</button></div>) : (<div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity"><button onClick={() => startEditingHistoryEntry(entry)} className="p-1 text-gray-500 hover:text-primary"><Pencil size={16} /></button><button onClick={() => startDeletingHistoryEntry(entry)} className="p-1 text-gray-500 hover:text-red-500"><Trash2 size={16} /></button></div>)}</div></div>)}</li>))}</ul></div></div></div>}
    </div>
  );
};

export default Dashboard;