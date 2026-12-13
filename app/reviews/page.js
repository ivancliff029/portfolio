"use client"

import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Spinner from '@/components/ui/Spinner';

const StarRating = ({ rating, onRatingChange = null, interactive = false }) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          type="button"
          key={star}
          className={`text-xl transition ${rating >= star ? 'text-amber-500' : 'text-stone-300'}`}
          onClick={() => interactive && onRatingChange(star)}
          disabled={!interactive}
          aria-label={`Rate ${star} stars`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

const engineeringFirms = [
  {
    name: 'Cedos Engineering',
    url: 'https://cedosengineering.com/',
    description: 'Mechanical and structural engineering solutions'
  },
  {
    name: 'LEI Engineering',
    url: 'https://www.leiengineering.com/',
    description: 'Civil and environmental engineering services'
  }
];

const ReviewCard = ({ review }) => {
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Date not available';
    const dateObj = timestamp && typeof timestamp.toDate === 'function' ? timestamp.toDate() : new Date(timestamp);
    return dateObj.toLocaleDateString();
  };

  const matchingFirm = engineeringFirms.find((firm) =>
    review.companyName?.toLowerCase().includes(firm.name.toLowerCase()) ||
    firm.name.toLowerCase().includes(review.companyName?.toLowerCase() || '')
  );

  return (
    <article className="card-surface rounded-[1.75rem] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">{review.title}</h3>
          <p className="mt-2 text-sm text-slate-500">{review.name}</p>
        </div>
        <StarRating rating={review.rating} />
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{review.reviewMessage}</p>

      <div className="mt-5 border-t border-stone-900/10 pt-4 text-sm text-slate-500">
        <p>
          Company:{' '}
          {matchingFirm ? (
            <a href={matchingFirm.url} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-700 underline-offset-4 hover:underline">
              {review.companyName}
            </a>
          ) : (
            <span className="font-medium text-slate-700">{review.companyName}</span>
          )}
        </p>
        <p className="mt-2">Posted on {formatDate(review.createdAt)}</p>
      </div>
    </article>
  );
};

const StatusMessage = ({ message, type }) => {
  if (!message) return null;

  return (
    <div className={`mb-6 rounded-2xl border px-4 py-3 text-sm ${type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
      {message}
    </div>
  );
};

const EngineeringLinks = () => {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {engineeringFirms.map((firm) => (
        <a
          key={firm.name}
          href={firm.url}
          target="_blank"
          rel="noopener noreferrer"
          className="card-surface rounded-[1.75rem] p-5 transition hover:-translate-y-1"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Featured firm</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-950">{firm.name}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{firm.description}</p>
        </a>
      ))}
    </div>
  );
};

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    reviewMessage: '',
    name: '',
    email: '',
    companyName: '',
    rating: 0
  });
  const [statusMessage, setStatusMessage] = useState(null);
  const [statusType, setStatusType] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFirm, setSelectedFirm] = useState('');

  useEffect(() => {
    const fetchApprovedReviews = async () => {
      try {
        setReviews([]);
      } catch (error) {
        console.error('Error fetching reviews:', error);
        setStatusMessage('Failed to load reviews. Please refresh the page.');
        setStatusType('error');
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedReviews();
  }, []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleRatingChange = (value) => {
    setFormData((prev) => ({ ...prev, rating: value }));
  };

  const handleSelectFirm = (firmName) => {
    setSelectedFirm(firmName);
    setFormData((prev) => ({ ...prev, companyName: firmName }));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      reviewMessage: '',
      name: '',
      email: '',
      companyName: '',
      rating: 0
    });
    setSelectedFirm('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.rating === 0) {
      setStatusMessage('Please select a rating before submitting.');
      setStatusType('error');
      return;
    }

    const newReview = {
      ...formData,
      status: 'pending',
      createdAt: new Date()
    };

    try {
      console.log('New review submission:', newReview);
      resetForm();
      setStatusMessage('Review submitted successfully. It will appear after approval.');
      setStatusType('success');

      setTimeout(() => {
        setStatusMessage(null);
        setStatusType(null);
      }, 5000);
    } catch (error) {
      console.error('Error submitting review:', error);
      setStatusMessage('Failed to submit review. Please try again.');
      setStatusType('error');
    }
  };

  if (loading) {
    return (
      <div className="site-shell min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="site-shell min-h-screen" id="top">
      <Navbar />
      <main className="px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="section-wrap">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="section-label">Reviews</p>
              <h1 className="mt-4 section-title">Client feedback and project references.</h1>
            </div>
            <p className="section-copy max-w-2xl">
              Some reviews come from direct product work, while others reflect collaborations with engineering and business teams.
            </p>
          </div>

          <section className="mt-12">
            <EngineeringLinks />
          </section>

          <section className="mt-14">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-slate-950">Latest reviews</h2>
            </div>

            {reviews.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <div className="card-surface rounded-[2rem] p-10 text-center">
                <p className="text-slate-600">No approved reviews yet.</p>
                <p className="mt-2 text-sm text-slate-500">Be the first to share your experience.</p>
              </div>
            )}
          </section>

          <section className="mt-16 grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <p className="section-label">Add a review</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-950">Share how the work felt from your side.</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Short, direct feedback is ideal. Mention the project context, what improved, and how the collaboration felt.
              </p>
            </div>

            <div className="card-surface rounded-[2rem] p-6 sm:p-8">
              <StatusMessage message={statusMessage} type={statusType} />

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="title" className="mb-2 block text-sm font-medium text-slate-700">Review title</label>
                  <input
                    type="text"
                    id="title"
                    className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-slate-200"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Summarize your experience"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="reviewMessage" className="mb-2 block text-sm font-medium text-slate-700">Your review</label>
                  <textarea
                    id="reviewMessage"
                    className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-slate-200"
                    value={formData.reviewMessage}
                    onChange={handleInputChange}
                    placeholder="Share the details of your experience"
                    required
                    rows={5}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">Your name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-slate-200"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-slate-200"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Company</label>
                  <div className="mb-3 flex flex-wrap gap-3">
                    {engineeringFirms.map((firm) => (
                      <button
                        key={firm.name}
                        type="button"
                        onClick={() => handleSelectFirm(firm.name)}
                        className={`rounded-full px-4 py-2 text-sm transition ${selectedFirm === firm.name ? 'bg-slate-950 text-white' : 'border border-stone-900/10 bg-white text-slate-600 hover:bg-stone-50'}`}
                      >
                        {firm.name}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    id="companyName"
                    className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-slate-200"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter company name or select above"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Your rating</label>
                  <StarRating rating={formData.rating} onRatingChange={handleRatingChange} interactive={true} />
                </div>

                <button type="submit" className="button-primary w-full">
                  Submit review
                </button>
              </form>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Reviews;