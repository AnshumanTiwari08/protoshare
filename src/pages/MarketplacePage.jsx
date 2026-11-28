import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, PlusCircle, SlidersHorizontal } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { CATEGORIES } from '../lib/constants';
import EquipmentCard from '../components/marketplace/EquipmentCard';

export default function MarketplacePage() {
  const { equipment } = useData();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [college, setCollege] = useState('all');
  const [locationFilter, setLocationFilter] = useState('');
  const [priceFilter, setPriceFilter] = useState('all'); // 'all' | 'free' | 'paid'
  const [availability, setAvailability] = useState('all'); // 'all' | 'available'
  const [deliveryOnly, setDeliveryOnly] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  const colleges = useMemo(
    () => Array.from(new Set(equipment.map((e) => e.institution).filter(Boolean))),
    [equipment]
  );

  const filtered = useMemo(() => {
    let list = equipment.filter((item) => {
      if (search) {
        const q = search.toLowerCase();
        const match =
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.owner_name.toLowerCase().includes(q) ||
          item.institution.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (category !== 'all' && item.category !== category) return false;
      if (college !== 'all' && item.institution !== college) return false;
      if (locationFilter && !item.pickup_location.toLowerCase().includes(locationFilter.toLowerCase())) {
        return false;
      }
      if (priceFilter === 'free' && item.rental_amount > 0) return false;
      if (priceFilter === 'paid' && item.rental_amount === 0) return false;
      if (availability === 'available' && (item.status !== 'available' || item.available_quantity <= 0)) {
        return false;
      }
      if (deliveryOnly && !item.pan_india_delivery) return false;
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.rental_amount - b.rental_amount);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.rental_amount - a.rental_amount);
    if (sortBy === 'newest') list = [...list].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    return list;
  }, [equipment, search, category, college, locationFilter, priceFilter, availability, deliveryOnly, sortBy]);

  return (
    <div className="min-h-screen bg-navy-50/40 pb-16">
      {/* Header */}
      <div className="page-header">
        <div className="container-custom flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="badge bg-cyan-500/20 text-cyan-300 mb-2">Hardware Marketplace</span>
            <h1 className="text-3xl sm:text-4xl font-black">Explore Available Hardware</h1>
            <p className="text-navy-200 text-sm mt-1">
              Borrow microcontrollers, sensors, robotics kits & testing gear from verified peers and clubs.
            </p>
          </div>
          {user && (
            <Link to="/equipment/new" className="btn-cyan shrink-0">
              <PlusCircle className="w-4 h-4" /> List Your Equipment
            </Link>
          )}
        </div>
      </div>

      <div className="container-custom mt-8">
        {/* Filters Bar */}
        <div className="card p-5 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-navy-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Arduino, Raspberry Pi, sensors, or project needs..."
                className="input-field pl-10"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="select-field"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="select-field"
              >
                <option value="all">All Colleges</option>
                {colleges.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="select-field"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-navy-100">
            <span className="text-xs font-semibold text-navy-500 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Quick Filters:
            </span>
            <input
              type="text"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="Filter by pickup location..."
              className="px-3 py-1.5 text-xs rounded-lg border border-navy-200 focus:outline-none focus:ring-2 focus:ring-electric-500"
            />
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-lg border border-navy-200 bg-white"
            >
              <option value="all">All Pricing</option>
              <option value="free">Free to Borrow</option>
              <option value="paid">Nominal Rental</option>
            </select>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-lg border border-navy-200 bg-white"
            >
              <option value="all">Any Availability</option>
              <option value="available">Available Now</option>
            </select>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-navy-700 cursor-pointer px-2 py-1 rounded-lg bg-cyan-500/10">
              <input
                type="checkbox"
                checked={deliveryOnly}
                onChange={(e) => setDeliveryOnly(e.target.checked)}
                className="rounded border-navy-300"
              />
              Pan-India Delivery Only
            </label>
            <span className="ml-auto text-xs font-semibold text-navy-600">
              Showing {filtered.length} item{filtered.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="card p-12 text-center">
            <p className="text-lg font-bold text-navy-900 mb-1">No matching equipment found</p>
            <p className="text-sm text-navy-600 mb-4">Try clearing some filters or searching another keyword.</p>
            <button
              onClick={() => {
                setSearch('');
                setCategory('all');
                setCollege('all');
                setLocationFilter('');
                setPriceFilter('all');
                setAvailability('all');
              }}
              className="btn-secondary btn-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <EquipmentCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
