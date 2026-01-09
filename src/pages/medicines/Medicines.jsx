import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { Search, Plus, Edit, Trash2, AlertTriangle } from 'lucide-react';
import { fetchMedicines, createMedicine, updateMedicine, deleteMedicine } from '../../store/slices/medicineSlice';
import MedicineForm from '../../components/medicines/MedicineForm';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { formatDate, formatCurrency } from '../../utils/helpers';
import toast from 'react-hot-toast';

const Medicines = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { medicines, pagination, loading } = useSelector((state) => state.medicines);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [showLowStock, setShowLowStock] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('filter') === 'lowstock') {
      setShowLowStock(true);
    }
  }, [location]);

  useEffect(() => {
    dispatch(fetchMedicines({ 
      page: currentPage, 
      search, 
      lowStock: showLowStock 
    }));
  }, [dispatch, currentPage, search, showLowStock]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleAddMedicine = async (formData) => {
    try {
      if (editingMedicine) {
        await dispatch(updateMedicine({ id: editingMedicine._id, formData })).unwrap();
        toast.success('Medicine updated successfully');
        setEditingMedicine(null);
      } else {
        await dispatch(createMedicine(formData)).unwrap();
        toast.success('Medicine added successfully');
      }
      dispatch(fetchMedicines({ page: currentPage, search, lowStock: showLowStock }));
    } catch (error) {
      toast.error(error);
    }
  };

  const handleEditMedicine = (medicine) => {
    setEditingMedicine(medicine);
    setShowForm(true);
  };

  const handleDeleteMedicine = async (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      try {
        await dispatch(deleteMedicine(id)).unwrap();
        toast.success('Medicine deleted successfully');
      } catch (error) {
        toast.error(error);
      }
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingMedicine(null);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleLowStockToggle = (checked) => {
    setShowLowStock(checked);
    setCurrentPage(1);
  };

  // Sort medicines to show low stock items first
  const sortedMedicines = [...medicines].sort((a, b) => {
    if (a.quantity < 10 && b.quantity >= 10) return -1;
    if (a.quantity >= 10 && b.quantity < 10) return 1;
    return 0;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Medicine Management</h1>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Add Medicine</span>
        </button>
      </div>

      {showLowStock && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertTriangle className="text-red-500 mr-2" size={20} />
            <span className="text-red-700 font-medium">Showing medicines with low stock </span>
          </div>
        </div>
      )}

      <div className="card">
        <div className="mb-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search medicines..."
              value={search}
              onChange={handleSearch}
              className="pl-10 input-field"
            />
          </div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showLowStock}
              onChange={(e) => handleLowStockToggle(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm text-gray-700">Show Low Stock Only</span>
          </label>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <Loader size="lg" />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Medicine
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Manufacturer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Expiry Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sortedMedicines.map((medicine) => (
                    <tr key={medicine._id} className={medicine.quantity < 10 ? 'bg-red-50' : ''}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {medicine.image && (
                            <img
                              className="h-10 w-10 rounded-lg object-cover mr-3"
                              src={`${process.env.REACT_APP_API_URL.replace('/api', '')}/${medicine.image.replace('src\\', '').replace('src/', '').replace(/\\/g, '/')}`}
                              alt={medicine.name}
                            />
                          )}
                          <div>
                            <div className={`text-sm font-medium ${medicine.quantity < 10 ? 'text-red-900' : 'text-gray-900'}`}>
                              {medicine.name}
                            </div>
                            <div className={`text-sm ${medicine.quantity < 10 ? 'text-red-600' : 'text-gray-500'}`}>
                              {medicine.description?.substring(0, 50)}...
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${medicine.quantity < 10 ? 'text-red-600' : 'text-gray-500'}`}>
                        {medicine.manufacturer || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className={`text-sm font-bold ${
                            medicine.quantity < 10 ? 'text-red-700' : 'text-gray-900'
                          }`}>
                            {medicine.quantity}
                          </span>
                          {medicine.quantity < 10 && (
                            <AlertTriangle className="ml-2 text-red-500" size={16} />
                          )}
                        </div>
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${medicine.quantity < 10 ? 'text-red-700 font-medium' : 'text-gray-900'}`}>
                        {formatCurrency(medicine.price)}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${medicine.quantity < 10 ? 'text-red-600' : 'text-gray-500'}`}>
                        {formatDate(medicine.expiryDate)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button
                          onClick={() => handleEditMedicine(medicine)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteMedicine(medicine._id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <Pagination pagination={pagination} onPageChange={handlePageChange} />
          </>
        )}
      </div>

      <MedicineForm
        isOpen={showForm}
        onClose={handleCloseForm}
        onSubmit={handleAddMedicine}
        initialData={editingMedicine ? {
          name: editingMedicine.name,
          description: editingMedicine.description,
          manufacturer: editingMedicine.manufacturer,
          manufacturingDate: editingMedicine.manufacturingDate?.split('T')[0],
          expiryDate: editingMedicine.expiryDate?.split('T')[0],
          quantity: editingMedicine.quantity,
          price: editingMedicine.price
        } : null}
      />
    </div>
  );
};

export default Medicines;