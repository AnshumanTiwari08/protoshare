import { useState } from 'react';
import toast from 'react-hot-toast';

export function AboutPage() {
  return (
    <div className="container-custom py-16 max-w-4xl">
      <span className="badge-primary mb-3">About Us</span>
      <h1 className="text-4xl font-black text-navy-900 mb-4">About ProtoShare</h1>
      <p className="text-lg text-navy-600 leading-relaxed mb-6">
        ProtoShare is a collaborative hardware-sharing, equipment exchange, and campus workshop partnership platform built to make technical education and prototyping affordable for every student.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="card p-6">
          <h3 className="font-bold text-navy-900 mb-2">1. Hardware Exchange</h3>
          <p className="text-sm text-navy-600">Students and clubs lend unused microcontrollers, sensors, and lab instruments safely with transparent deposits.</p>
        </div>
        <div className="card p-6">
          <h3 className="font-bold text-navy-900 mb-2">2. Campus Connect</h3>
          <p className="text-sm text-navy-600">Colleges and schools connect directly with verified technical communities within and across campuses.</p>
        </div>
        <div className="card p-6">
          <h3 className="font-bold text-navy-900 mb-2">3. Workshop Exchange</h3>
          <p className="text-sm text-navy-600">Clubs supply kits at nominal fees in exchange for conducting hands-on educational workshops.</p>
        </div>
      </div>
    </div>
  );
}

export function FAQPage() {
  const faqs = [
    { q: 'How are deposits handled?', a: 'Deposits are agreed transparently before pickup and refunded in full once the owner confirms safe return of the equipment.' },
    { q: 'What is a Workshop Exchange?', a: 'Instead of paying full commercial rental, schools and colleges partner with student clubs who supply kits and teach a hands-on workshop for a mutually agreed nominal fee.' },
    { q: 'Who can list hardware?', a: 'Verified students, registered student clubs/groups, and participating institutions can list hardware.' },
    { q: 'How do I switch between Demo Mode and Supabase?', a: 'Set VITE_DEMO_MODE=false and provide VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env, then run supabase/schema.sql in your Supabase SQL editor.' },
  ];
  return (
    <div className="container-custom py-16 max-w-3xl">
      <h1 className="text-3xl font-black text-navy-900 mb-8">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqs.map((f) => (
          <div key={f.q} className="card p-6">
            <h3 className="font-bold text-navy-900 mb-2">{f.q}</h3>
            <p className="text-sm text-navy-600">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container-custom py-16 max-w-2xl">
      <h1 className="text-3xl font-black text-navy-900 mb-2">Contact ProtoShare</h1>
      <p className="text-navy-600 mb-8">Have questions about campus onboarding or partnerships? Reach out.</p>
      {sent ? (
        <div className="card p-6 bg-emerald-50 border-emerald-200 text-emerald-800">
          Thank you for reaching out! Our team will respond shortly.
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success('Message sent!');
            setSent(true);
          }}
          className="card p-6 space-y-4"
        >
          <input required type="text" placeholder="Your Name" className="input-field" />
          <input required type="email" placeholder="Your Email" className="input-field" />
          <textarea required rows={4} placeholder="How can we help?" className="textarea-field" />
          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      )}
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="container-custom py-16 max-w-3xl space-y-4">
      <h1 className="text-3xl font-black text-navy-900">Terms of Service</h1>
      <p className="text-sm text-navy-600">
        Borrowers agree to return hardware in the same working condition by the agreed due date. Owners agree to accurately describe item condition and refund deposits promptly upon return verification.
      </p>
      <p className="text-sm text-navy-600">
        Campus Partnerships require mutually accepted terms regarding workshop dates, equipment quantities, and nominal fees.
      </p>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="container-custom py-16 max-w-3xl space-y-4">
      <h1 className="text-3xl font-black text-navy-900">Privacy Policy</h1>
      <p className="text-sm text-navy-600">
        ProtoShare never exposes private contact details publicly. Authentication is handled via Supabase Auth without storing raw passwords in application tables.
      </p>
    </div>
  );
}
