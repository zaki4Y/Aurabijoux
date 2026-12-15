import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';
import AdminShell from '../components/admin/AdminShell';
import AdminField from '../components/admin/AdminField';
import AdminSwitch from '../components/admin/AdminSwitch';
import SegmentedControl from '../components/admin/SegmentedControl';
import ProductPreviewCard from '../components/admin/ProductPreviewCard';
import ImageDropzone from '../components/admin/ImageDropzone';
import { adminFetch } from '../services/adminApi';

const CATEGORY_OPTIONS = [
  { value: 'rings', label: 'Rings' },
  { value: 'necklaces', label: 'Necklaces' },
  { value: 'earrings', label: 'Earrings' },
  { value: 'bracelets', label: 'Bracelets' },
];

const METAL_OPTIONS = ['gold', 'white-gold', 'rose-gold', 'silver', 'platinum'];
const STONE_OPTIONS = ['diamond', 'pearl', 'sapphire', 'emerald', 'ruby', 'none'];

const formatPrice = (value) => {
  const number = Number(value);
  if (!value || Number.isNaN(number)) return '— DH';
  return `${number.toLocaleString('en-US')} DH`;
};

const formatOption = (value) =>
  value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

const SectionHeading = ({ index, title, subtitle }) => (
  <div className="mb-6 flex items-baseline gap-4 border-b border-white/10 pb-4">
    <span aria-hidden="true" className="font-serif text-3xl leading-none text-primary-500/70">
      {index}
    </span>
    <div>
      <h2 className="font-serif text-xl text-bone">{title}</h2>
      {subtitle && (
        <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-bone/35">
          {subtitle}
        </p>
      )}
    </div>
  </div>
);

const ChevronSelect = ({ id, name, value, onChange, children }) => (
  <div className="relative">
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      className="admin-select"
    >
      {children}
    </select>
    <svg
      className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-bone/30"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M6 9l6 6 6-6"
      />
    </svg>
  </div>
);

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    originalPrice: '',
    category: 'rings',
    metal: 'gold',
    stone: 'diamond',
    image: '',
    description: '',
    inStock: true,
    isNew: false,
    isBestseller: false,
  });
  const [isLoadingProduct, setIsLoadingProduct] = useState(isEdit);
  const [isSaving, setIsSaving] = useState(false);
  const [imageError, setImageError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (!isEdit) {
      setIsLoadingProduct(false);
      return;
    }

    let isMounted = true;

    const fetchProduct = async () => {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error('Failed to load products');
        }

        const products = await response.json();
        const product = products.find((p) => p.id === parseInt(id, 10));

        if (!isMounted) return;

        if (!product) {
          setLoadError('We could not find that piece in the collection.');
          return;
        }

        setFormData((prev) => ({
          ...prev,
          ...product,
          name: product.name ?? '',
          price: product.price ?? '',
          originalPrice: product.originalPrice ?? '',
          category: product.category ?? prev.category,
          metal: product.metal ?? prev.metal,
          stone: product.stone ?? prev.stone,
          image: product.image ?? '',
          description: product.description ?? '',
          inStock: product.inStock ?? prev.inStock,
          isNew: product.isNew ?? prev.isNew,
          isBestseller: product.isBestseller ?? prev.isBestseller,
        }));
      } catch (error) {
        console.error('Failed to load product:', error);
        if (isMounted) {
          setLoadError('We could not load this piece. Please try again.');
        }
      } finally {
        if (isMounted) {
          setIsLoadingProduct(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'image') {
      setImageError('');
    }

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Please give the piece a name.';
    }

    if (!formData.price || Number(formData.price) <= 0) {
      nextErrors.price = 'Please enter a valid price.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      document
        .getElementById(firstInvalid === 'name' ? 'product-name' : 'product-price')
        ?.focus();
      return;
    }

    if (!formData.image) {
      setImageError('Please add a photograph before saving this piece.');
      document
        .getElementById('imagery-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setImageError('');
    setIsSaving(true);

    const url = isEdit
      ? `/api/products/${id}`
      : '/api/products';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const response = await adminFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          originalPrice: formData.originalPrice
            ? Number(formData.originalPrice)
            : null,
        }),
      });

      if (response.ok) {
        showToast(
          `Product ${isEdit ? 'updated' : 'added'} successfully`,
          'success'
        );
        navigate('/admin');
      } else {
        const errorData = await response.json().catch(() => ({}));
        showToast(errorData.error || 'Failed to save product', 'error');
      }
    } catch (error) {
      console.error('Error saving product:', error);
      showToast('Error saving product', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoadingProduct) {
    return (
      <AdminShell>
        <div role="status" className="mx-auto flex min-h-[60vh] max-w-5xl flex-col items-center justify-center gap-6 px-6 text-center">
          <div aria-hidden="true" className="h-12 w-12 animate-spin rounded-full border border-white/10 border-t-primary-500" />
          <p className="admin-label">Loading product details</p>
        </div>
      </AdminShell>
    );
  }

  if (loadError) {
    return (
      <AdminShell>
        <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
          <div role="alert" className="rounded-2xl border border-semantic-error/35 bg-semantic-error/10 p-6 text-sm leading-relaxed text-[#E7B8B8]">
            {loadError}
          </div>
          <Link to="/admin" className="admin-ghost mt-6 min-h-11">Back to catalogue</Link>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-bone/40 transition-colors duration-300 hover:text-primary-300"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M19 12H5m6-6l-6 6 6 6"
                />
              </svg>
              Back to dashboard
            </Link>

            <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-primary-300/70">
              Atelier · Catalogue
            </p>
            <h1 className="mt-3 font-serif text-4xl tracking-tight text-bone sm:text-5xl">
              {isEdit ? 'Refine the piece' : 'Introduce a new piece'}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-bone/70">
              {isEdit
                ? 'Adjust the details of this creation and save it back to the live catalogue.'
                : 'Set the details, add a photograph, and publish a new creation to the boutique.'}
            </p>
          </div>

          <div className="hidden shrink-0 border-l border-white/10 pl-6 lg:block">
            <p className="admin-label">Catalogue number</p>
            <p className="mt-2 font-serif text-2xl text-bone/70">
              {isEdit ? `N° ${id}` : 'N° —'}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-bone/65">
              Draft in progress
            </p>
          </div>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(260px,340px)_1fr] lg:items-start">
          {/* Left rail */}
          <div className="space-y-5 lg:sticky lg:top-28">
            <ProductPreviewCard product={formData} />

            <div className="admin-panel hidden p-5 lg:block">
              <p className="admin-label">Atelier notes</p>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-bone/70">
                <li className="flex gap-2">
                  <span className="text-primary-500">—</span>
                  Photograph on a clean, neutral surface.
                </li>
                <li className="flex gap-2">
                  <span className="text-primary-500">—</span>
                  Keep the name evocative and concise.
                </li>
                <li className="flex gap-2">
                  <span className="text-primary-500">—</span>
                  Prices are shown to clients in MAD (DH).
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.03 }}
            className="space-y-6"
            noValidate
          >
            {/* 01 · Identity */}
            <section className="admin-panel p-6 sm:p-8">
              <SectionHeading
                index="01"
                title="Identity"
                subtitle="How the piece introduces itself"
              />
              <div className="space-y-6">
                <AdminField
                  id="product-name"
                  label="Product name"
                  required
                  hint={`${formData.name.length}/120`}
                  error={fieldErrors.name}
                >
                  <input
                    id="product-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'product-name-error' : undefined}
                    placeholder="Eternal Diamond Ring"
                    className="admin-input"
                  />
                </AdminField>

                <AdminField label="Category" hint="Choose a collection">
                  <SegmentedControl
                    name="category"
                    label="Category"
                    value={formData.category}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, category: value }))
                    }
                    options={CATEGORY_OPTIONS}
                  />
                </AdminField>
              </div>
            </section>

            {/* 02 · Pricing */}
            <section className="admin-panel p-6 sm:p-8">
              <SectionHeading
                index="02"
                title="Pricing"
                subtitle="Value in Moroccan dirham"
              />
              <div className="grid gap-6 sm:grid-cols-2">
                <AdminField
                  id="product-price"
                  label="Price"
                  required
                  hint="MAD"
                  error={fieldErrors.price}
                >
                  <div className="relative">
                    <input
                      id="product-price"
                      name="price"
                      type="number"
                      min="0"
                      step="1"
                      required
                      value={formData.price}
                      onChange={handleChange}
                      aria-invalid={Boolean(fieldErrors.price)}
                      aria-describedby={fieldErrors.price ? 'product-price-error' : undefined}
                      placeholder="3500"
                      className="admin-input pr-12"
                    />
                    <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-xs uppercase tracking-[0.14em] text-bone/65">
                      DH
                    </span>
                  </div>
                  <p className="text-xs text-bone/65">
                    Boutique price: {formatPrice(formData.price)}
                  </p>
                </AdminField>

                <AdminField
                  id="product-original-price"
                  label="Compare-at price"
                  hint="Optional"
                >
                  <div className="relative">
                    <input
                      id="product-original-price"
                      name="originalPrice"
                      type="number"
                      min="0"
                      step="1"
                      value={formData.originalPrice}
                      onChange={handleChange}
                      placeholder="4200"
                      className="admin-input pr-12"
                    />
                    <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-xs uppercase tracking-[0.14em] text-bone/65">
                      DH
                    </span>
                  </div>
                  <p className="text-xs text-bone/65">
                    Shown as a struck-through reference.
                  </p>
                </AdminField>
              </div>
            </section>

            {/* 03 · Classification */}
            <section className="admin-panel p-6 sm:p-8">
              <SectionHeading
                index="03"
                title="Classification"
                subtitle="Materials and stones"
              />
              <div className="grid gap-6 sm:grid-cols-2">
                <AdminField id="product-metal" label="Metal">
                  <ChevronSelect
                    id="product-metal"
                    name="metal"
                    value={formData.metal}
                    onChange={handleChange}
                  >
                    {METAL_OPTIONS.map((metal) => (
                      <option key={metal} value={metal}>
                        {formatOption(metal)}
                      </option>
                    ))}
                  </ChevronSelect>
                </AdminField>

                <AdminField id="product-stone" label="Stone">
                  <ChevronSelect
                    id="product-stone"
                    name="stone"
                    value={formData.stone}
                    onChange={handleChange}
                  >
                    {STONE_OPTIONS.map((stone) => (
                      <option key={stone} value={stone}>
                        {formatOption(stone)}
                      </option>
                    ))}
                  </ChevronSelect>
                </AdminField>
              </div>
            </section>

            {/* 04 · Imagery */}
            <section
              id="imagery-section"
              className="admin-panel scroll-mt-28 p-6 sm:p-8"
            >
              <SectionHeading
                index="04"
                title="Imagery"
                subtitle="One photograph, beautifully lit"
              />
              <ImageDropzone
                id="product-image"
                value={formData.image}
                onChange={(value) => {
                  setImageError('');
                  setFormData((prev) => ({ ...prev, image: value }));
                }}
                error={imageError}
              />
            </section>

            {/* 05 · Story */}
            <section className="admin-panel p-6 sm:p-8">
              <SectionHeading
                index="05"
                title="Story"
                subtitle="The words that accompany the piece"
              />
              <AdminField
                id="product-description"
                label="Description"
                hint={`${formData.description.length}/600`}
              >
                <textarea
                  id="product-description"
                  name="description"
                  rows={6}
                  maxLength={600}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the craftsmanship, materials, and the moment this piece belongs to."
                  className="admin-textarea"
                />
              </AdminField>
            </section>

            {/* 06 · Visibility */}
            <section className="admin-panel p-6 sm:p-8">
              <SectionHeading
                index="06"
                title="Visibility"
                subtitle="How the piece appears in the boutique"
              />
              <div className="grid gap-4 sm:grid-cols-3">
                <AdminSwitch
                  name="inStock"
                  checked={formData.inStock}
                  onChange={handleChange}
                  label="In stock"
                  description="Available to purchase now."
                />
                <AdminSwitch
                  name="isNew"
                  checked={formData.isNew}
                  onChange={handleChange}
                  label="New arrival"
                  description="Show a new-season badge."
                />
                <AdminSwitch
                  name="isBestseller"
                  checked={formData.isBestseller}
                  onChange={handleChange}
                  label="Bestseller"
                  description="Feature among the most loved."
                />
              </div>
            </section>

            {/* Actions */}
            <div className="sticky bottom-4 z-20">
              <div className="admin-panel flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[10px] uppercase tracking-[0.18em] text-bone/30">
                  {isEdit
                    ? 'Changes are saved to the live catalogue.'
                    : 'The piece is published once saved.'}
                </p>
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="admin-ghost min-h-11"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    aria-busy={isSaving}
                    className="admin-cta min-h-11"
                  >
                    {isSaving ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" />
                        Saving…
                      </>
                    ) : (
                      <>
                        {isEdit ? 'Save changes' : 'Publish piece'}
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 12h14m-6-6l6 6-6 6"
                          />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </AdminShell>
  );
};

export default ProductForm;
